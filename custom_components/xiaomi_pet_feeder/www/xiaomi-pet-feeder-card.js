var j3=Object.create;var s2=Object.defineProperty;var q3=Object.getOwnPropertyDescriptor;var L5=(H,C)=>(C=Symbol[H])?C:Symbol.for("Symbol."+H),i1=H=>{throw TypeError(H)};var M5=(H,C,V)=>C in H?s2(H,C,{enumerable:!0,configurable:!0,writable:!0,value:V}):H[C]=V;var C5=(H,C)=>s2(H,"name",{value:C,configurable:!0});var W1=H=>[,,,j3(H?.[L5("metadata")]??null)],e5=["class","method","getter","setter","accessor","field","value","get","set"],c1=H=>H!==void 0&&typeof H!="function"?i1("Function expected"):H,Y3=(H,C,V,L,M)=>({kind:e5[H],name:C,metadata:L,addInitializer:e=>V._?i1("Already initialized"):M.push(c1(e||null))}),h1=(H,C)=>M5(C,L5("metadata"),H[3]),O=(H,C,V,L)=>{for(var M=0,e=H[C>>1],r=e&&e.length;M<r;M++)C&1?e[M].call(V):L=e[M].call(V,L);return L},G=(H,C,V,L,M,e)=>{var r,t,o,A,n,i=C&7,s=!!(C&8),v=!!(C&16),w=i>3?H.length+1:i?s?1:2:0,$1=e5[i+5],S1=i>3&&(H[w-1]=[]),v2=H[w]||(H[w]=[]),S=i&&(!v&&!s&&(M=M.prototype),i<5&&(i>3||!v)&&q3(i<4?M:{get[V](){return H5(this,e)},set[V](b){return V5(this,e,b)}},V));i?v&&i<4&&C5(e,(i>2?"set ":i>1?"get ":"")+V):C5(M,V);for(var F=L.length-1;F>=0;F--)A=Y3(i,V,o={},H[3],v2),i&&(A.static=s,A.private=v,n=A.access={has:v?b=>X3(M,b):b=>V in b},i^3&&(n.get=v?b=>(i^1?H5:J3)(b,M,i^4?e:S.get):b=>b[V]),i>2&&(n.set=v?(b,Z2)=>V5(b,M,Z2,i^4?e:S.set):(b,Z2)=>b[V]=Z2)),t=(0,L[F])(i?i<4?v?e:S[$1]:i>4?void 0:{get:S.get,set:S.set}:M,A),o._=1,i^4||t===void 0?c1(t)&&(i>4?S1.unshift(t):i?v?e=t:S[$1]=t:M=t):typeof t!="object"||t===null?i1("Object expected"):(c1(r=t.get)&&(S.get=r),c1(r=t.set)&&(S.set=r),c1(r=t.init)&&S1.unshift(r));return i||h1(H,M),S&&s2(M,V,S),v?i^4?e:S:M},D=(H,C,V)=>M5(H,typeof C!="symbol"?C+"":C,V),u2=(H,C,V)=>C.has(H)||i1("Cannot "+V),X3=(H,C)=>Object(C)!==C?i1('Cannot use the "in" operator on this value'):H.has(C),H5=(H,C,V)=>(u2(H,C,"read from private field"),V?V.call(H):C.get(H)),U=(H,C,V)=>C.has(H)?i1("Cannot add the same private member more than once"):C instanceof WeakSet?C.add(H):C.set(H,V),V5=(H,C,V,L)=>(u2(H,C,"write to private field"),L?L.call(H,V):C.set(H,V),V),J3=(H,C,V)=>(u2(H,C,"access private method"),V);var I1=globalThis,G1=I1.ShadowRoot&&(I1.ShadyCSS===void 0||I1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,S2=Symbol(),r5=new WeakMap,O1=class{constructor(C,V,L){if(this._$cssResult$=!0,L!==S2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=V}get styleSheet(){let C=this.o,V=this.t;if(G1&&C===void 0){let L=V!==void 0&&V.length===1;L&&(C=r5.get(V)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),L&&r5.set(V,C))}return C}toString(){return this.cssText}},t5=H=>new O1(typeof H=="string"?H:H+"",void 0,S2),Z=(H,...C)=>{let V=H.length===1?H[0]:C.reduce((L,M,e)=>L+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+H[e+1],H[0]);return new O1(V,H,S2)},o5=(H,C)=>{if(G1)H.adoptedStyleSheets=C.map(V=>V instanceof CSSStyleSheet?V:V.styleSheet);else for(let V of C){let L=document.createElement("style"),M=I1.litNonce;M!==void 0&&L.setAttribute("nonce",M),L.textContent=V.cssText,H.appendChild(L)}},c2=G1?H=>H:H=>H instanceof CSSStyleSheet?(C=>{let V="";for(let L of C.cssRules)V+=L.cssText;return t5(V)})(H):H;var{is:C0,defineProperty:H0,getOwnPropertyDescriptor:V0,getOwnPropertyNames:L0,getOwnPropertySymbols:M0,getPrototypeOf:e0}=Object,U1=globalThis,i5=U1.trustedTypes,r0=i5?i5.emptyScript:"",t0=U1.reactiveElementPolyfillSupport,f1=(H,C)=>H,g1={toAttribute(H,C){switch(C){case Boolean:H=H?r0:null;break;case Object:case Array:H=H==null?H:JSON.stringify(H)}return H},fromAttribute(H,C){let V=H;switch(C){case Boolean:V=H!==null;break;case Number:V=H===null?null:Number(H);break;case Object:case Array:try{V=JSON.parse(H)}catch{V=null}}return V}},z1=(H,C)=>!C0(H,C),a5={attribute:!0,type:String,converter:g1,reflect:!1,useDefault:!1,hasChanged:z1};Symbol.metadata??=Symbol("metadata"),U1.litPropertyMetadata??=new WeakMap;var N=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,V=a5){if(V.state&&(V.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((V=Object.create(V)).wrapped=!0),this.elementProperties.set(C,V),!V.noAccessor){let L=Symbol(),M=this.getPropertyDescriptor(C,L,V);M!==void 0&&H0(this.prototype,C,M)}}static getPropertyDescriptor(C,V,L){let{get:M,set:e}=V0(this.prototype,C)??{get(){return this[V]},set(r){this[V]=r}};return{get:M,set(r){let t=M?.call(this);e?.call(this,r),this.requestUpdate(C,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??a5}static _$Ei(){if(this.hasOwnProperty(f1("elementProperties")))return;let C=e0(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(f1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f1("properties"))){let V=this.properties,L=[...L0(V),...M0(V)];for(let M of L)this.createProperty(M,V[M])}let C=this[Symbol.metadata];if(C!==null){let V=litPropertyMetadata.get(C);if(V!==void 0)for(let[L,M]of V)this.elementProperties.set(L,M)}this._$Eh=new Map;for(let[V,L]of this.elementProperties){let M=this._$Eu(V,L);M!==void 0&&this._$Eh.set(M,V)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let V=[];if(Array.isArray(C)){let L=new Set(C.flat(1/0).reverse());for(let M of L)V.unshift(c2(M))}else C!==void 0&&V.push(c2(C));return V}static _$Eu(C,V){let L=V.attribute;return L===!1?void 0:typeof L=="string"?L:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,V=this.constructor.elementProperties;for(let L of V.keys())this.hasOwnProperty(L)&&(C.set(L,this[L]),delete this[L]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return o5(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,V,L){this._$AK(C,L)}_$ET(C,V){let L=this.constructor.elementProperties.get(C),M=this.constructor._$Eu(C,L);if(M!==void 0&&L.reflect===!0){let e=(L.converter?.toAttribute!==void 0?L.converter:g1).toAttribute(V,L.type);this._$Em=C,e==null?this.removeAttribute(M):this.setAttribute(M,e),this._$Em=null}}_$AK(C,V){let L=this.constructor,M=L._$Eh.get(C);if(M!==void 0&&this._$Em!==M){let e=L.getPropertyOptions(M),r=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:g1;this._$Em=M;let t=r.fromAttribute(V,e.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(C,V,L,M=!1,e){if(C!==void 0){let r=this.constructor;if(M===!1&&(e=this[C]),L??=r.getPropertyOptions(C),!((L.hasChanged??z1)(e,V)||L.useDefault&&L.reflect&&e===this._$Ej?.get(C)&&!this.hasAttribute(r._$Eu(C,L))))return;this.C(C,V,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,V,{useDefault:L,reflect:M,wrapped:e},r){L&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,r??V??this[C]),e!==!0||r!==void 0)||(this._$AL.has(C)||(this.hasUpdated||L||(V=void 0),this._$AL.set(C,V)),M===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(V){Promise.reject(V)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,e]of this._$Ep)this[M]=e;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[M,e]of L){let{wrapped:r}=e,t=this[M];r!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,e,t)}}let C=!1,V=this._$AL;try{C=this.shouldUpdate(V),C?(this.willUpdate(V),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(V)):this._$EM()}catch(L){throw C=!1,this._$EM(),L}C&&this._$AE(V)}willUpdate(C){}_$AE(C){this._$EO?.forEach(V=>V.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(V=>this._$ET(V,this[V])),this._$EM()}updated(C){}firstUpdated(C){}};N.elementStyles=[],N.shadowRootOptions={mode:"open"},N[f1("elementProperties")]=new Map,N[f1("finalized")]=new Map,t0?.({ReactiveElement:N}),(U1.reactiveElementVersions??=[]).push("2.1.2");var k2=globalThis,A5=H=>H,Q1=k2.trustedTypes,d5=Q1?Q1.createPolicy("lit-html",{createHTML:H=>H}):void 0,v5="$lit$",z=`lit$${Math.random().toFixed(9).slice(2)}$`,Z5="?"+z,o0=`<${Z5}>`,L1=document,b1=()=>L1.createComment(""),k1=H=>H===null||typeof H!="object"&&typeof H!="function",P2=Array.isArray,i0=H=>P2(H)||typeof H?.[Symbol.iterator]=="function",h2=`[ 	
\f\r]`,y1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,n5=/-->/g,p5=/>/g,H1=RegExp(`>|${h2}(?:([^\\s"'>=/]+)(${h2}*=${h2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),m5=/'/g,l5=/"/g,s5=/^(?:script|style|textarea|title)$/i,w2=H=>(C,...V)=>({_$litType$:H,strings:C,values:V}),a=w2(1),T7=w2(2),F7=w2(3),f=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),x5=new WeakMap,V1=L1.createTreeWalker(L1,129);function u5(H,C){if(!P2(H)||!H.hasOwnProperty("raw"))throw Error("invalid template strings array");return d5!==void 0?d5.createHTML(C):C}var a0=(H,C)=>{let V=H.length-1,L=[],M,e=C===2?"<svg>":C===3?"<math>":"",r=y1;for(let t=0;t<V;t++){let o=H[t],A,n,i=-1,s=0;for(;s<o.length&&(r.lastIndex=s,n=r.exec(o),n!==null);)s=r.lastIndex,r===y1?n[1]==="!--"?r=n5:n[1]!==void 0?r=p5:n[2]!==void 0?(s5.test(n[2])&&(M=RegExp("</"+n[2],"g")),r=H1):n[3]!==void 0&&(r=H1):r===H1?n[0]===">"?(r=M??y1,i=-1):n[1]===void 0?i=-2:(i=r.lastIndex-n[2].length,A=n[1],r=n[3]===void 0?H1:n[3]==='"'?l5:m5):r===l5||r===m5?r=H1:r===n5||r===p5?r=y1:(r=H1,M=void 0);let v=r===H1&&H[t+1].startsWith("/>")?" ":"";e+=r===y1?o+o0:i>=0?(L.push(A),o.slice(0,i)+v5+o.slice(i)+z+v):o+z+(i===-2?t:v)}return[u5(H,e+(H[V]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),L]},P1=class H{constructor({strings:C,_$litType$:V},L){let M;this.parts=[];let e=0,r=0,t=C.length-1,o=this.parts,[A,n]=a0(C,V);if(this.el=H.createElement(A,L),V1.currentNode=this.el.content,V===2||V===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(M=V1.nextNode())!==null&&o.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let i of M.getAttributeNames())if(i.endsWith(v5)){let s=n[r++],v=M.getAttribute(i).split(z),w=/([.?@])?(.*)/.exec(s);o.push({type:1,index:e,name:w[2],strings:v,ctor:w[1]==="."?f2:w[1]==="?"?g2:w[1]==="@"?y2:A1}),M.removeAttribute(i)}else i.startsWith(z)&&(o.push({type:6,index:e}),M.removeAttribute(i));if(s5.test(M.tagName)){let i=M.textContent.split(z),s=i.length-1;if(s>0){M.textContent=Q1?Q1.emptyScript:"";for(let v=0;v<s;v++)M.append(i[v],b1()),V1.nextNode(),o.push({type:2,index:++e});M.append(i[s],b1())}}}else if(M.nodeType===8)if(M.data===Z5)o.push({type:2,index:e});else{let i=-1;for(;(i=M.data.indexOf(z,i+1))!==-1;)o.push({type:7,index:e}),i+=z.length-1}e++}}static createElement(C,V){let L=L1.createElement("template");return L.innerHTML=C,L}};function a1(H,C,V=H,L){if(C===f)return C;let M=L!==void 0?V._$Co?.[L]:V._$Cl,e=k1(C)?void 0:C._$litDirective$;return M?.constructor!==e&&(M?._$AO?.(!1),e===void 0?M=void 0:(M=new e(H),M._$AT(H,V,L)),L!==void 0?(V._$Co??=[])[L]=M:V._$Cl=M),M!==void 0&&(C=a1(H,M._$AS(H,C.values),M,L)),C}var O2=class{constructor(C,V){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=V}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:V},parts:L}=this._$AD,M=(C?.creationScope??L1).importNode(V,!0);V1.currentNode=M;let e=V1.nextNode(),r=0,t=0,o=L[0];for(;o!==void 0;){if(r===o.index){let A;o.type===2?A=new w1(e,e.nextSibling,this,C):o.type===1?A=new o.ctor(e,o.name,o.strings,this,C):o.type===6&&(A=new b2(e,this,C)),this._$AV.push(A),o=L[++t]}r!==o?.index&&(e=V1.nextNode(),r++)}return V1.currentNode=L1,M}p(C){let V=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(C,L,V),V+=L.strings.length-2):L._$AI(C[V])),V++}},w1=class H{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,V,L,M){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=C,this._$AB=V,this._$AM=L,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,V=this._$AM;return V!==void 0&&C?.nodeType===11&&(C=V.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,V=this){C=a1(this,C,V),k1(C)?C===d||C==null||C===""?(this._$AH!==d&&this._$AR(),this._$AH=d):C!==this._$AH&&C!==f&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):i0(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==d&&k1(this._$AH)?this._$AA.nextSibling.data=C:this.T(L1.createTextNode(C)),this._$AH=C}$(C){let{values:V,_$litType$:L}=C,M=typeof L=="number"?this._$AC(C):(L.el===void 0&&(L.el=P1.createElement(u5(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===M)this._$AH.p(V);else{let e=new O2(M,this),r=e.u(this.options);e.p(V),this.T(r),this._$AH=e}}_$AC(C){let V=x5.get(C.strings);return V===void 0&&x5.set(C.strings,V=new P1(C)),V}k(C){P2(this._$AH)||(this._$AH=[],this._$AR());let V=this._$AH,L,M=0;for(let e of C)M===V.length?V.push(L=new H(this.O(b1()),this.O(b1()),this,this.options)):L=V[M],L._$AI(e),M++;M<V.length&&(this._$AR(L&&L._$AB.nextSibling,M),V.length=M)}_$AR(C=this._$AA.nextSibling,V){for(this._$AP?.(!1,!0,V);C!==this._$AB;){let L=A5(C).nextSibling;A5(C).remove(),C=L}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},A1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,V,L,M,e){this.type=1,this._$AH=d,this._$AN=void 0,this.element=C,this.name=V,this._$AM=M,this.options=e,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=d}_$AI(C,V=this,L,M){let e=this.strings,r=!1;if(e===void 0)C=a1(this,C,V,0),r=!k1(C)||C!==this._$AH&&C!==f,r&&(this._$AH=C);else{let t=C,o,A;for(C=e[0],o=0;o<e.length-1;o++)A=a1(this,t[L+o],V,o),A===f&&(A=this._$AH[o]),r||=!k1(A)||A!==this._$AH[o],A===d?C=d:C!==d&&(C+=(A??"")+e[o+1]),this._$AH[o]=A}r&&!M&&this.j(C)}j(C){C===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},f2=class extends A1{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===d?void 0:C}},g2=class extends A1{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==d)}},y2=class extends A1{constructor(C,V,L,M,e){super(C,V,L,M,e),this.type=5}_$AI(C,V=this){if((C=a1(this,C,V,0)??d)===f)return;let L=this._$AH,M=C===d&&L!==d||C.capture!==L.capture||C.once!==L.once||C.passive!==L.passive,e=C!==d&&(L===d||M);M&&this.element.removeEventListener(this.name,this,L),e&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},b2=class{constructor(C,V,L){this.element=C,this.type=6,this._$AN=void 0,this._$AM=V,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(C){a1(this,C)}};var A0=k2.litHtmlPolyfillSupport;A0?.(P1,w1),(k2.litHtmlVersions??=[]).push("3.3.3");var S5=(H,C,V)=>{let L=V?.renderBefore??C,M=L._$litPart$;if(M===void 0){let e=V?.renderBefore??null;L._$litPart$=M=new w1(C.insertBefore(b1(),e),e,void 0,V??{})}return M._$AI(H),M};var B2=globalThis,R=class extends N{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let V=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=S5(V,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return f}};R._$litElement$=!0,R.finalized=!0,B2.litElementHydrateSupport?.({LitElement:R});var d0=B2.litElementPolyfillSupport;d0?.({LitElement:R});(B2.litElementVersions??=[]).push("4.2.2");var n0={attribute:!0,type:String,converter:g1,reflect:!1,hasChanged:z1},p0=(H=n0,C,V)=>{let{kind:L,metadata:M}=V,e=globalThis.litPropertyMetadata.get(M);if(e===void 0&&globalThis.litPropertyMetadata.set(M,e=new Map),L==="setter"&&((H=Object.create(H)).wrapped=!0),e.set(V.name,H),L==="accessor"){let{name:r}=V;return{set(t){let o=C.get.call(this);C.set.call(this,t),this.requestUpdate(r,o,H,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,H,t),t}}}if(L==="setter"){let{name:r}=V;return function(t){let o=this[r];C.call(this,t),this.requestUpdate(r,o,H,!0,t)}}throw Error("Unsupported decorator location: "+L)};function M1(H){return(C,V)=>typeof V=="object"?p0(H,C,V):((L,M,e)=>{let r=M.hasOwnProperty(e);return M.constructor.createProperty(e,L),r?Object.getOwnPropertyDescriptor(M,e):void 0})(H,C,V)}function B1(H){return M1({...H,state:!0,attribute:!1})}var j1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},d1=H=>(...C)=>({_$litDirective$:H,values:C}),Q=class{constructor(C){}get _$AU(){return this._$AM._$AU}_$AT(C,V,L){this._$Ct=C,this._$AM=V,this._$Ci=L}_$AS(C,V){return this.update(C,V)}update(C,V){return this.render(...V)}};var q1=d1(class extends Q{constructor(H){if(super(H),H.type!==j1.ATTRIBUTE||H.name!=="class"||H.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(H){return" "+Object.keys(H).filter(C=>H[C]).join(" ")+" "}update(H,[C]){if(this.st===void 0){this.st=new Set,H.strings!==void 0&&(this.nt=new Set(H.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in C)C[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(C)}let V=H.element.classList;for(let L of this.st)L in C||(V.remove(L),this.st.delete(L));for(let L in C){let M=!!C[L];M===this.st.has(L)||this.nt?.has(L)||(M?(V.add(L),this.st.add(L)):(V.remove(L),this.st.delete(L)))}return f}});var c5="important",m0=" !"+c5,e1=d1(class extends Q{constructor(H){if(super(H),H.type!==j1.ATTRIBUTE||H.name!=="style"||H.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(H){return Object.keys(H).reduce((C,V)=>{let L=H[V];return L==null?C:C+`${V=V.includes("-")?V:V.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${L};`},"")}update(H,[C]){let{style:V}=H.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(C)),this.render(C);for(let L of this.ft)C[L]==null&&(this.ft.delete(L),L.includes("-")?V.removeProperty(L):V[L]=null);for(let L in C){let M=C[L];if(M!=null){this.ft.add(L);let e=typeof M=="string"&&M.endsWith(m0);L.includes("-")||e?V.setProperty(L,e?M.slice(0,-11):M,e?c5:""):V[L]=M}}return f}});var K="xiaomi_pet_feeder",p1="xiaomi-pet-feeder-card",T1=`${p1}-editor`,n1=["tile","overview","dial","graph","day"],H2=["status","bowl","eaten","goal","progress","next","log","plan","portions","feed"],l0=["icon","name","state","bowl","eaten","goal","progress","next","graph","plan","meals","portions","feed"],X1=["buttons","select","slider"],J1=["goal","progress"],C2=["card","plain"],T2={tile:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!1,progress:!1,next:!1,portions:!0,feed:!0},overview:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!0,progress:!0,next:!0,plan:!1,meals:!1,portions:!0,feed:!0},dial:{name:!0,state:!0,bowl:!0,eaten:!0,goal:!0,progress:!0,next:!0,plan:!1,meals:!1,portions:!0,feed:!0},graph:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!1,progress:!1,next:!0,graph:!0,plan:!1,meals:!1,portions:!0,feed:!0},day:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!0,progress:!0,next:!0,plan:!0,meals:!0,portions:!0,feed:!0}},k=H=>H.layout??"tile",V2=H=>l0.filter(C=>C in T2[H]),F2=(H,C)=>T2[H][C]??!1,c=(H,C)=>C in T2[k(H)]&&(H[`show_${C}`]??F2(k(H),C)),$=H=>H.portions_control??(k(H)==="overview"?"select":"buttons"),Y1=(H,C)=>H===void 0||C.includes(H),L2=H=>{if(!Y1(H.layout,n1))throw new Error(`"layout" must be one of: ${n1.join(", ")}`);if(!Y1(H.portions_control,X1))throw new Error(`"portions_control" must be one of: ${X1.join(", ")}`);if(!Y1(H.appearance,C2))throw new Error(`"appearance" must be one of: ${C2.join(", ")}`);if(!Y1(H.dial_value,J1))throw new Error(`"dial_value" must be one of: ${J1.join(", ")}`);if(H.device!==void 0&&typeof H.device!="string")throw new Error('"device" must be the ID of a device');let{entities:C}=H;if(C!==void 0&&(typeof C!="object"||C===null||Array.isArray(C)))throw new Error(`"entities" must have one entity for each of: ${H2.join(", ")}`);if(C?.problems!==void 0&&!Array.isArray(C.problems))throw new Error('"entities.problems" must be a list of binary sensors')};var x0={status:"sensor.status",bowl:"sensor.bowl_food",eaten:"sensor.eaten_today",goal:"sensor.food_goal",progress:"sensor.schedule_progress",next:"calendar.feeding",log:"sensor.feeding_log",plan:"sensor.feedings_left",portions:"number.portions",feed:"button.dispense"},R2=H=>H.substring(0,H.indexOf(".")),v0=(H,C)=>{let V=new Map;for(let M of Object.values(H.entities))if(M?.device_id===C&&M.platform===K){let e=R2(M.entity_id);V.set(`${e}.${M.translation_key}`,M.entity_id)}let L={};for(let M of H2){let e=V.get(x0[M]);e&&(L[M]=e)}return L},M2=H=>Object.values(H.entities).find(C=>C?.platform===K&&C.device_id&&H.devices[C.device_id])?.device_id??void 0,F1=(H,C)=>{let V=C?H.entities[C]:void 0;return V?.platform===K?V.device_id??void 0:void 0},g=(H,C)=>{if(!C.device)return C.entities??{};let V=v0(H,C.device);return C.goal_entity&&(V.goal=C.goal_entity),V},m1=H=>[...H2.flatMap(C=>H[C]??[]),...H.problems??[]],l1=H=>H.status??H.bowl??H.eaten??H.feed??m1(H)[0],B=H=>H!==void 0&&H.state!=="unavailable"&&H.state!=="unknown";var Z0=new Set("primary accent red pink purple deep-purple indigo blue light-blue cyan teal green light-green lime yellow amber orange deep-orange brown light-grey grey dark-grey blue-grey black white primary-text secondary-text disabled".split(" ")),O5=H=>Z0.has(H)?`var(--${H}-color)`:H,f5=H=>{if(H.time_format==="language"||H.time_format==="system"){let C=H.time_format==="language"?H.language:void 0;return new Date(2023,0,1,22).toLocaleString(C).includes("10")}return H.time_format==="12"},s0=H=>H.locale.time_zone==="local"&&Intl.DateTimeFormat().resolvedOptions().timeZone||H.config.time_zone,R1=(H,C,V=s0(H))=>new Intl.DateTimeFormat(H.locale.language,{hour:"numeric",minute:"2-digit",hourCycle:f5(H.locale)?"h12":"h23",timeZone:V}).format(C),E2=(H,C)=>{let V=new Date(Date.UTC(2024,0,1,C));return f5(H.locale)?new Intl.DateTimeFormat(H.locale.language,{hour:"numeric",hourCycle:"h12",timeZone:"UTC"}).format(V):R1(H,V,"UTC")},E1=(H,C)=>{let V=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23",timeZone:C}).formatToParts(H),L=M=>Number(V.find(e=>e.type===M)?.value??0);return{year:L("year"),month:L("month"),day:L("day"),hour:L("hour"),minute:L("minute"),second:L("second")}},h5=({year:H,month:C,day:V,hour:L,minute:M,second:e})=>Date.UTC(H,C-1,V,L,M,e),_2=(H,C)=>{let V=h5(H),L=V;for(let M=0;M<2;M++)L+=V-h5(E1(new Date(L),C));return new Date(L)},g5=(H,C)=>_2({...E1(H,C),hour:0,minute:0,second:0},C),u0=["cs","de","fi","fr","sk","sv"],e2=(H,C)=>`${Math.round(C)}${u0.includes(H.locale.language.split("-")[0])?" ":""}%`;var b5=10,y5={food_stuck:"error",bowl_error:"error",food_low:"warning",low_intake:"warning",refill_due:"warning"},S0="dispensing",m=(H,C)=>C?H.states[C]:void 0,c0=(H,C)=>m(H,C.status)?.state===S0,h0=(H,C)=>{let V=m(H,C.status);if(V&&y5[V.state])return{severity:y5[V.state],stateObj:V,text:H.formatEntityState(V)};for(let L of C.problems??[]){let M=m(H,L);if(M?.state==="on")return{severity:"warning",stateObj:M,text:H.formatEntityName(M,{type:"entity"})||H.formatEntityName(M)}}},O0=/^(\d+)-(\d+)-(\d+)[ T](\d+):(\d+)/,f0=(H,C)=>{if(!C||C.state==="unavailable")return;if(!C.entity_id.startsWith("calendar.")){let o=new Date(C.state);return isNaN(o.getTime())?void 0:o}let V=O0.exec(String(C.attributes.start_time??""));if(!V)return;let[L,M,e,r,t]=V.slice(1).map(Number);return _2({year:L,month:M,day:e,hour:r,minute:t,second:0},H.config.time_zone)},g0=(H,C)=>{let V=f0(H,C);return V&&R1(H,V)},k5=H=>{if(!H)return;let{min:C,max:V,step:L}=H.attributes,M=Number(H.state);return{stateObj:H,value:B(H)&&!isNaN(M)?M:C??1,min:C??1,max:V??15,step:L||1}},D2=H=>{let C=B(H)?Number(H.state):NaN;return C>0?C:void 0},r2=(H,C)=>{let V=D2(C),L=B(H)?Number(H.state):NaN;return V&&!isNaN(L)?L/V*100:void 0},y0=5,P5=({value:H,min:C,max:V,step:L})=>{let M=[];for(let e=C;e<=V&&M.length<y0;e+=L)M.push(e);return M.includes(H)||(M[M.length-1]=H),M},w5=H=>{let C=H.split(".")[0];return{domain:C,service:["button","input_button"].includes(C)?"press":"turn_on"}},B5=(H,C)=>{let V=g(H,C),L=m(H,l1(V));if(!L)return;let M=h0(H,V),e=!M&&c0(H,V),r=L.state==="unavailable";return{entities:V,main:L,name:H.formatEntityName(L,C.name??{type:"device"})||H.formatEntityName(L),alert:M,dispensing:e,unavailable:r,notice:M?.text??(e||r?H.formatEntityState(L):void 0),next:g0(H,m(H,V.next))}};var T5=()=>new Array(24).fill(0),b0=(H,C)=>{let V=H?.attributes.records;if(!Array.isArray(V))return;let L=T5();for(let{time:M,type:e,grams:r}of V){if(e!=="meal"||!M||!r)continue;let t=new Date(M);isNaN(t.getTime())||(L[E1(t,C).hour]+=r)}return L},k0=(H,C)=>{let V=T5(),L;for(let{s:M,lu:e}of H){let r=M===""?NaN:Number(M);if(!isNaN(r)){if(L!==void 0){let t=r>=L?r-L:r;V[E1(new Date(e*1e3),C).hour]+=t}L=r}}return V},P0=async(H,C,V=new Date)=>{let L=H.config.time_zone,M=await H.callWS({type:"history/history_during_period",start_time:g5(V,L).toISOString(),entity_ids:[C],minimal_response:!0,no_attributes:!0,significant_changes_only:!1});return k0(M[C]??[],L)},t2=class{hours;_source;_changed;constructor(C){this._changed=C}update(C,{log:V,eaten:L}){let M=m(C,V),e=Array.isArray(M?.attributes.records)?M:m(C,L);if(e===this._source)return;this._source=e;let r=b0(e,C.config.time_zone);if(r||!e){this.hours=r;return}P0(C,e.entity_id).then(t=>{this._source===e&&(this.hours=t,this._changed())},()=>{})}};var j=(H,C,V)=>{H.dispatchEvent(new CustomEvent(C,{bubbles:!0,composed:!0,detail:V}))};var w0=2e3,o2=class{_chosen;_saving=Promise.resolve();_host;_changed;constructor(C,V){this._host=C,this._changed=V}read(C){let V=k5(C);return V&&{...V,value:this._chosen??V.value}}settle(C){Number(C?.state)===this._chosen&&(this._chosen=void 0)}choose(C){let V=this._host.hass,{portions:L}=g(V,this._host._config);if(!L)return;this._chosen=C,this._changed();let M=V.callService(R2(L),"set_value",{value:C},{entity_id:L});this._saving=M,M.then(()=>window.setTimeout(()=>this._forget(M),w0),()=>this._forget(M))}step({value:C,min:V,max:L,step:M},e){j(this._host,"haptic","light"),this.choose(Math.min(L,Math.max(V,C+e*M)))}feed(C){let V=this._host.hass,{feed:L}=g(V,this._host._config);if(!L||!C||C.busy)return;let{domain:M,service:e}=w5(L);j(this._host,"haptic","light"),C.run(this._saving.then(()=>V.callService(M,e,{},{entity_id:L})))}_forget(C){this._saving===C&&(this._chosen=void 0,this._saving=Promise.resolve(),this._changed())}};var F5="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var R5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var E5="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var _5="M10 3H14V14H10V3M10 21V17H14V21H10Z";var D5="M15 5H18L16.5 7L15 5M5 2H19C20.11 2 21 2.9 21 4V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V4C3 2.9 3.9 2 5 2M5 4V8H19V4H5M5 20H19V10H5V20M7 12H17V14H7V12M7 16H17V18H7V16Z";var N5="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";var $5="M19,13H5V11H19V13Z";var W5="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M7,13H17V11H7";var I5="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var G5="M8.35,3C9.53,2.83 10.78,4.12 11.14,5.9C11.5,7.67 10.85,9.25 9.67,9.43C8.5,9.61 7.24,8.32 6.87,6.54C6.5,4.77 7.17,3.19 8.35,3M15.5,3C16.69,3.19 17.35,4.77 17,6.54C16.62,8.32 15.37,9.61 14.19,9.43C13,9.25 12.35,7.67 12.72,5.9C13.08,4.12 14.33,2.83 15.5,3M3,7.6C4.14,7.11 5.69,8 6.5,9.55C7.26,11.13 7,12.79 5.87,13.28C4.74,13.77 3.2,12.89 2.41,11.32C1.62,9.75 1.9,8.08 3,7.6M21,7.6C22.1,8.08 22.38,9.75 21.59,11.32C20.8,12.89 19.26,13.77 18.13,13.28C17,12.79 16.74,11.13 17.5,9.55C18.31,8 19.86,7.11 21,7.6M19.33,18.38C19.37,19.32 18.65,20.36 17.79,20.75C16,21.57 13.88,19.87 11.89,19.87C9.9,19.87 7.76,21.64 6,20.75C5,20.26 4.31,18.96 4.44,17.88C4.62,16.39 6.41,15.59 7.47,14.5C8.88,13.09 9.88,10.44 11.89,10.44C13.89,10.44 14.95,13.05 16.3,14.5C17.41,15.72 19.26,16.75 19.33,18.38Z";var U5="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var z5="M11,13.5V21.5H3V13.5H11M12,2L17.5,11H6.5L12,2M17.5,13C20,13 22,15 22,17.5C22,20 20,22 17.5,22C15,22 13,20 13,17.5C13,15 15,13 17.5,13Z";var Q5="M4,9H20V11H4V9M4,13H14V15H4V13Z";var K5="M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 15L17.55 9.54L16.13 8.13L13 11.25V2H11V11.25L7.88 8.13L6.46 9.55L12 15Z";var B0=()=>{let H=document.body.querySelector("action-handler");if(H)return H;let C=document.createElement("action-handler");return document.body.appendChild(C),C},j5=d1(class extends Q{update(H,[C]){return B0().bind?.(H.element,C),f}render(H){return f}}),q=H=>H!==void 0&&H.action!=="none",q5=(H,C,V)=>j(H,"hass-action",{config:C,action:V}),Y5=(H,C)=>j(H,"hass-more-info",{entityId:C});var X5={"card.name":"Futterautomat","card.description":"Futter im Napf, heute gefressenes Futter und eine Taste, um dein Haustier zu f\xFCttern.","card.in_bowl":"{value} im Napf","card.eaten_today":"{value} heute gefressen","card.progress":"{value} des Plans","card.of_goal":"{value} von {goal}","card.percent_of_goal":"{value} von {goal}","card.goal_percent":"{value} des Ziels","card.no_records":"Heute keine Eintr\xE4ge","card.next_feeding":"N\xE4chste F\xFCtterung {time}","card.feed":"F\xFCttern","card.portions":"Portionen","card.portion":"Portion","card.portions_unit":"Portionen","card.grams":"\u2248 {grams} g","card.no_feeder":"W\xE4hle einen Futterautomaten oder seine Entit\xE4ten","card.device_not_found":"Dieser Futterautomat existiert nicht mehr","label.bowl":"Im Napf","label.eaten":"Heute gefressen","label.progress":"Zeitplan","label.eaten_of":"Gefressen / {goal}","label.goal":"Tagesziel","label.next":"N\xE4chste F\xFCtterung","label.state":"Status","day.pending":"Geplant","day.dispensed":"Ausgegeben","day.skipped":"Heute ausgelassen","day.failed":"Fehlgeschlagen","day.food_stuck":"Futterstau","day.out_of_food":"Kein Futter","day.bowl_full":"Napf voll","day.interrupted_by_update":"Durch ein Update unterbrochen","day.app":"Aus der Ferne ausgegeben","day.button":"Von Hand ausgegeben","day.meal":"Gefressen","editor.source":"Datenquelle","editor.source.device":"Futterautomat","editor.source.entities":"Entit\xE4ten","editor.device":"Futterautomat","editor.entities":"Entit\xE4ten","editor.entities.status":"Status","editor.entities.bowl":"Futter im Napf","editor.entities.eaten":"Heute gefressenes Futter","editor.entities.goal":"Futterziel heute","editor.entities.goal_helper":"Ein eigener Sensor oder eine eigene Zahl, in Gramm","editor.entities.progress":"Fortschritt des Zeitplans","editor.entities.next":"N\xE4chste F\xFCtterung","editor.entities.next_helper":"Ein Kalender oder ein Zeitstempel-Sensor","editor.entities.log":"Futterprotokoll","editor.entities.log_helper":"Optional, f\xFCr das Diagramm. Ohne es nutzt das Diagramm den Verlauf des heute gefressenen Futters","editor.entities.plan":"Geplante F\xFCtterungen","editor.entities.plan_helper":"Optional, f\xFCr die F\xFCtterungen des Tages: der Sensor der heute verbleibenden F\xFCtterungen","editor.entities.portions":"Auszugebende Portionen","editor.entities.feed":"Taste zum F\xFCttern","editor.entities.problems":"Warnungen","editor.entities.problems_helper":"Werden angezeigt, solange sie aktiv sind","editor.layout":"Layout","editor.layout.tile":"Kachel","editor.layout.overview":"\xDCbersicht","editor.layout.dial":"Rund","editor.layout.graph":"Diagramm","editor.layout.day":"Tagesplan","editor.displayed_elements":"Angezeigte Elemente","editor.element.icon":"Symbol","editor.element.name":"Name","editor.element.state":"Status und Warnungen","editor.element.bowl":"Futter im Napf","editor.element.eaten":"Heute gefressenes Futter","editor.element.goal":"Futterziel","editor.element.progress":"Fortschritt des Zeitplans","editor.element.next":"N\xE4chste F\xFCtterung","editor.element.graph":"Diagramm des Tages","editor.element.plan":"F\xFCtterungen des Tages","editor.element.meals":"Was dein Haustier gefressen hat","editor.element.portions":"Portionen","editor.element.feed":"Taste zum F\xFCttern","editor.goal_entity":"Anderes Futterziel","editor.goal_entity_helper":"Standardm\xE4\xDFig das f\xFCr heute geplante Futter","editor.dial_value":"Der Bogen misst","editor.dial_value.goal":"Futterziel","editor.dial_value.progress":"Zeitplan","editor.style":"Stil","editor.appearance":"Rahmen","editor.appearance.card":"Karte","editor.appearance.plain":"Ohne Rahmen, wie More-Info","editor.controls":"Bedienelemente","editor.portions_control":"Steuerung der Portionen","editor.portions_control.buttons":"Tasten","editor.portions_control.select":"Segmente","editor.portions_control.slider":"Schieberegler","editor.action_name":"Text der Taste"};var N2={"card.name":"Pet feeder","card.description":"Food in the bowl, food eaten today and a button to feed your pet.","card.in_bowl":"{value} in the bowl","card.eaten_today":"{value} eaten today","card.progress":"{value} of the schedule","card.of_goal":"{value} of {goal}","card.percent_of_goal":"{value} of {goal}","card.goal_percent":"{value} of the goal","card.no_records":"No records today","card.next_feeding":"Next feeding {time}","card.feed":"Feed","card.portions":"Portions","card.portion":"portion","card.portions_unit":"portions","card.grams":"\u2248 {grams} g","card.no_feeder":"Choose a feeder or its entities","card.device_not_found":"This feeder no longer exists","label.bowl":"In the bowl","label.eaten":"Eaten today","label.progress":"Schedule","label.eaten_of":"Eaten of {goal}","label.goal":"Today's goal","label.next":"Next feeding","label.state":"Status","day.pending":"Scheduled","day.dispensed":"Dispensed","day.skipped":"Skipped today","day.failed":"Failed","day.food_stuck":"Food jam","day.out_of_food":"Out of food","day.bowl_full":"Bowl full","day.interrupted_by_update":"Interrupted by an update","day.app":"Dispensed remotely","day.button":"Dispensed by hand","day.meal":"Ate","editor.source":"Data source","editor.source.device":"Feeder","editor.source.entities":"Entities","editor.device":"Feeder","editor.entities":"Entities","editor.entities.status":"Status","editor.entities.bowl":"Food in the bowl","editor.entities.eaten":"Food eaten today","editor.entities.goal":"Food goal today","editor.entities.goal_helper":"A sensor or a number of your own, in grams","editor.entities.progress":"Schedule progress","editor.entities.next":"Next feeding","editor.entities.next_helper":"A calendar or a timestamp sensor","editor.entities.log":"Feeding log","editor.entities.log_helper":"Optional, for the graph. Without it, the graph uses the history of the food eaten today","editor.entities.plan":"Scheduled feedings","editor.entities.plan_helper":"Optional, for the feedings of the day: the sensor of the feedings left today","editor.entities.portions":"Portions to dispense","editor.entities.feed":"Feed button","editor.entities.problems":"Alerts","editor.entities.problems_helper":"Shown while they are on","editor.layout":"Layout","editor.layout.tile":"Tile","editor.layout.overview":"Overview","editor.layout.dial":"Dial","editor.layout.graph":"Graph","editor.layout.day":"Daily plan","editor.displayed_elements":"Displayed elements","editor.element.icon":"Icon","editor.element.name":"Name","editor.element.state":"Status and alerts","editor.element.bowl":"Food in the bowl","editor.element.eaten":"Food eaten today","editor.element.goal":"Food goal","editor.element.progress":"Schedule progress","editor.element.next":"Next feeding","editor.element.graph":"Graph of the day","editor.element.plan":"Feedings of the day","editor.element.meals":"What your pet ate","editor.element.portions":"Portions","editor.element.feed":"Feed button","editor.goal_entity":"Another food goal","editor.goal_entity_helper":"By default, the food scheduled for today","editor.dial_value":"The arc measures","editor.dial_value.goal":"Food goal","editor.dial_value.progress":"Schedule","editor.style":"Style","editor.appearance":"Frame","editor.appearance.card":"Card","editor.appearance.plain":"Frameless, like more-info","editor.controls":"Controls","editor.portions_control":"Portions control","editor.portions_control.buttons":"Buttons","editor.portions_control.select":"Segments","editor.portions_control.slider":"Slider","editor.action_name":"Text of the button"};var J5={"card.name":"Comedero de mascotas","card.description":"Comida en el cuenco, comida consumida hoy y un bot\xF3n para alimentar a tu mascota.","card.in_bowl":"{value} en el cuenco","card.eaten_today":"{value} comidos hoy","card.progress":"{value} del programa","card.of_goal":"{value} de {goal}","card.percent_of_goal":"{value} de {goal}","card.goal_percent":"{value} de la meta","card.no_records":"Sin registros hoy","card.next_feeding":"Pr\xF3xima comida {time}","card.feed":"Alimentar","card.portions":"Porciones","card.portion":"porci\xF3n","card.portions_unit":"porciones","card.grams":"\u2248 {grams} g","card.no_feeder":"Elige un comedero o sus entidades","card.device_not_found":"Este comedero ya no existe","label.bowl":"En el cuenco","label.eaten":"Comido hoy","label.progress":"Programa","label.eaten_of":"Comido de {goal}","label.goal":"Meta de hoy","label.next":"Pr\xF3xima comida","label.state":"Estado","day.pending":"Programada","day.dispensed":"Dispensada","day.skipped":"Omitida hoy","day.failed":"Fall\xF3","day.food_stuck":"Atasco de comida","day.out_of_food":"Sin comida","day.bowl_full":"Cuenco lleno","day.interrupted_by_update":"Interrumpida por una actualizaci\xF3n","day.app":"Dispensada a distancia","day.button":"Dispensada a mano","day.meal":"Comi\xF3","editor.source":"Origen de los datos","editor.source.device":"Comedero","editor.source.entities":"Entidades","editor.device":"Comedero","editor.entities":"Entidades","editor.entities.status":"Estado","editor.entities.bowl":"Comida en el cuenco","editor.entities.eaten":"Comida consumida hoy","editor.entities.goal":"Meta de comida de hoy","editor.entities.goal_helper":"Un sensor o un n\xFAmero tuyo, en gramos","editor.entities.progress":"Progreso del programa","editor.entities.next":"Pr\xF3xima comida","editor.entities.next_helper":"Un calendario o un sensor de fecha y hora","editor.entities.log":"Registro de alimentaci\xF3n","editor.entities.log_helper":"Opcional, para el gr\xE1fico. Sin \xE9l, el gr\xE1fico usa el historial de la comida consumida hoy","editor.entities.plan":"Comidas programadas","editor.entities.plan_helper":"Opcional, para las comidas del d\xEDa: el sensor de comidas restantes hoy","editor.entities.portions":"Porciones a dispensar","editor.entities.feed":"Bot\xF3n para alimentar","editor.entities.problems":"Alertas","editor.entities.problems_helper":"Se muestran mientras est\xE1n activas","editor.layout":"Dise\xF1o","editor.layout.tile":"Tile","editor.layout.overview":"Resumen","editor.layout.dial":"Circular","editor.layout.graph":"Gr\xE1fico","editor.layout.day":"Plan del d\xEDa","editor.displayed_elements":"Elementos visibles","editor.element.icon":"Icono","editor.element.name":"Nombre","editor.element.state":"Estado y alertas","editor.element.bowl":"Comida en el cuenco","editor.element.eaten":"Comida consumida hoy","editor.element.goal":"Meta de comida","editor.element.progress":"Progreso del programa","editor.element.next":"Pr\xF3xima comida","editor.element.graph":"Gr\xE1fico del d\xEDa","editor.element.plan":"Comidas del d\xEDa","editor.element.meals":"Lo que comi\xF3","editor.element.portions":"Porciones","editor.element.feed":"Bot\xF3n para alimentar","editor.goal_entity":"Otra meta de comida","editor.goal_entity_helper":"Por defecto, la comida programada para hoy","editor.dial_value":"El arco mide","editor.dial_value.goal":"Meta de comida","editor.dial_value.progress":"Programa","editor.style":"Estilo","editor.appearance":"Marco","editor.appearance.card":"Tarjeta","editor.appearance.plain":"Sin marco, como more-info","editor.controls":"Controles","editor.portions_control":"Control de porciones","editor.portions_control.buttons":"Botones","editor.portions_control.select":"Segmentos","editor.portions_control.slider":"Deslizador","editor.action_name":"Texto del bot\xF3n"};var C3={"card.name":"Distributeur de croquettes","card.description":"Nourriture dans la gamelle, nourriture mang\xE9e aujourd'hui et un bouton pour nourrir votre animal.","card.in_bowl":"{value} dans la gamelle","card.eaten_today":"{value} mang\xE9s aujourd'hui","card.progress":"{value} du programme","card.of_goal":"{value} sur {goal}","card.percent_of_goal":"{value} de {goal}","card.goal_percent":"{value} de l'objectif","card.no_records":"Aucun enregistrement aujourd'hui","card.next_feeding":"Prochain repas {time}","card.feed":"Nourrir","card.portions":"Portions","card.portion":"portion","card.portions_unit":"portions","card.grams":"\u2248 {grams} g","card.no_feeder":"Choisissez un distributeur ou ses entit\xE9s","card.device_not_found":"Ce distributeur n'existe plus","label.bowl":"Dans la gamelle","label.eaten":"Mang\xE9 aujourd'hui","label.progress":"Programme","label.eaten_of":"Mang\xE9 sur {goal}","label.goal":"Objectif du jour","label.next":"Prochain repas","label.state":"\xC9tat","day.pending":"Programm\xE9","day.dispensed":"Distribu\xE9","day.skipped":"Ignor\xE9 aujourd'hui","day.failed":"\xC9chec","day.food_stuck":"Nourriture bloqu\xE9e","day.out_of_food":"Plus de nourriture","day.bowl_full":"Gamelle pleine","day.interrupted_by_update":"Interrompu par une mise \xE0 jour","day.app":"Distribu\xE9 \xE0 distance","day.button":"Distribu\xE9 \xE0 la main","day.meal":"A mang\xE9","editor.source":"Source des donn\xE9es","editor.source.device":"Distributeur","editor.source.entities":"Entit\xE9s","editor.device":"Distributeur","editor.entities":"Entit\xE9s","editor.entities.status":"\xC9tat","editor.entities.bowl":"Nourriture dans la gamelle","editor.entities.eaten":"Nourriture mang\xE9e aujourd'hui","editor.entities.goal":"Objectif de nourriture du jour","editor.entities.goal_helper":"Un capteur ou un nombre \xE0 vous, en grammes","editor.entities.progress":"Progression du programme","editor.entities.next":"Prochain repas","editor.entities.next_helper":"Un calendrier ou un capteur d'horodatage","editor.entities.log":"Journal des repas","editor.entities.log_helper":"Facultatif, pour le graphique. Sans lui, le graphique utilise l'historique de la nourriture mang\xE9e aujourd'hui","editor.entities.plan":"Repas programm\xE9s","editor.entities.plan_helper":"Facultatif, pour les repas du jour : le capteur des repas restants aujourd'hui","editor.entities.portions":"Portions \xE0 distribuer","editor.entities.feed":"Bouton pour nourrir","editor.entities.problems":"Alertes","editor.entities.problems_helper":"Affich\xE9es tant qu'elles sont actives","editor.layout":"Disposition","editor.layout.tile":"Tuile","editor.layout.overview":"Aper\xE7u","editor.layout.dial":"Cadran","editor.layout.graph":"Graphique","editor.layout.day":"Programme du jour","editor.displayed_elements":"\xC9l\xE9ments affich\xE9s","editor.element.icon":"Ic\xF4ne","editor.element.name":"Nom","editor.element.state":"\xC9tat et alertes","editor.element.bowl":"Nourriture dans la gamelle","editor.element.eaten":"Nourriture mang\xE9e aujourd'hui","editor.element.goal":"Objectif de nourriture","editor.element.progress":"Progression du programme","editor.element.next":"Prochain repas","editor.element.graph":"Graphique du jour","editor.element.plan":"Repas du jour","editor.element.meals":"Ce que votre animal a mang\xE9","editor.element.portions":"Portions","editor.element.feed":"Bouton pour nourrir","editor.goal_entity":"Autre objectif de nourriture","editor.goal_entity_helper":"Par d\xE9faut, la nourriture programm\xE9e aujourd'hui","editor.dial_value":"L'arc mesure","editor.dial_value.goal":"Objectif","editor.dial_value.progress":"Programme","editor.style":"Style","editor.appearance":"Cadre","editor.appearance.card":"Carte","editor.appearance.plain":"Sans cadre, comme more-info","editor.controls":"Commandes","editor.portions_control":"Commande des portions","editor.portions_control.buttons":"Boutons","editor.portions_control.select":"Segments","editor.portions_control.slider":"Curseur","editor.action_name":"Texte du bouton"};var H3={"card.name":"Distributore di cibo","card.description":"Cibo nella ciotola, cibo mangiato oggi e un pulsante per nutrire il tuo animale.","card.in_bowl":"{value} nella ciotola","card.eaten_today":"{value} mangiati oggi","card.progress":"{value} del programma","card.of_goal":"{value} su {goal}","card.percent_of_goal":"{value} di {goal}","card.goal_percent":"{value} dell'obiettivo","card.no_records":"Nessuna registrazione oggi","card.next_feeding":"Prossimo pasto {time}","card.feed":"Nutri","card.portions":"Porzioni","card.portion":"porzione","card.portions_unit":"porzioni","card.grams":"\u2248 {grams} g","card.no_feeder":"Scegli un distributore o le sue entit\xE0","card.device_not_found":"Questo distributore non esiste pi\xF9","label.bowl":"Nella ciotola","label.eaten":"Mangiato oggi","label.progress":"Programma","label.eaten_of":"Mangiato su {goal}","label.goal":"Obiettivo di oggi","label.next":"Prossimo pasto","label.state":"Stato","day.pending":"Programmato","day.dispensed":"Erogato","day.skipped":"Saltato oggi","day.failed":"Non riuscito","day.food_stuck":"Cibo incastrato","day.out_of_food":"Cibo esaurito","day.bowl_full":"Ciotola piena","day.interrupted_by_update":"Interrotto da un aggiornamento","day.app":"Erogato a distanza","day.button":"Erogato a mano","day.meal":"Ha mangiato","editor.source":"Origine dei dati","editor.source.device":"Distributore","editor.source.entities":"Entit\xE0","editor.device":"Distributore","editor.entities":"Entit\xE0","editor.entities.status":"Stato","editor.entities.bowl":"Cibo nella ciotola","editor.entities.eaten":"Cibo mangiato oggi","editor.entities.goal":"Obiettivo di cibo di oggi","editor.entities.goal_helper":"Un tuo sensore o numero, in grammi","editor.entities.progress":"Avanzamento del programma","editor.entities.next":"Prossimo pasto","editor.entities.next_helper":"Un calendario o un sensore di data e ora","editor.entities.log":"Registro di alimentazione","editor.entities.log_helper":"Facoltativo, per il grafico. Senza, il grafico usa lo storico del cibo mangiato oggi","editor.entities.plan":"Pasti programmati","editor.entities.plan_helper":"Facoltativo, per i pasti del giorno: il sensore dei pasti rimanenti oggi","editor.entities.portions":"Porzioni da erogare","editor.entities.feed":"Pulsante per nutrire","editor.entities.problems":"Avvisi","editor.entities.problems_helper":"Mostrati finch\xE9 sono attivi","editor.layout":"Layout","editor.layout.tile":"Riquadro","editor.layout.overview":"Panoramica","editor.layout.dial":"Circolare","editor.layout.graph":"Grafico","editor.layout.day":"Piano del giorno","editor.displayed_elements":"Elementi visualizzati","editor.element.icon":"Icona","editor.element.name":"Nome","editor.element.state":"Stato e avvisi","editor.element.bowl":"Cibo nella ciotola","editor.element.eaten":"Cibo mangiato oggi","editor.element.goal":"Obiettivo di cibo","editor.element.progress":"Avanzamento del programma","editor.element.next":"Prossimo pasto","editor.element.graph":"Grafico del giorno","editor.element.plan":"Pasti del giorno","editor.element.meals":"Cosa ha mangiato il tuo animale","editor.element.portions":"Porzioni","editor.element.feed":"Pulsante per nutrire","editor.goal_entity":"Altro obiettivo di cibo","editor.goal_entity_helper":"Di norma, il cibo programmato per oggi","editor.dial_value":"L'arco misura","editor.dial_value.goal":"Obiettivo","editor.dial_value.progress":"Programma","editor.style":"Stile","editor.appearance":"Cornice","editor.appearance.card":"Scheda","editor.appearance.plain":"Senza cornice, come more-info","editor.controls":"Controlli","editor.portions_control":"Controllo delle porzioni","editor.portions_control.buttons":"Pulsanti","editor.portions_control.select":"Segmenti","editor.portions_control.slider":"Cursore","editor.action_name":"Testo del pulsante"};var i2={"card.name":"Comedouro","card.description":"Comida na tigela, comida ingerida hoje e um bot\xE3o para alimentar o seu animal.","card.in_bowl":"{value} na tigela","card.eaten_today":"{value} comidos hoje","card.progress":"{value} do programa","card.of_goal":"{value} de {goal}","card.percent_of_goal":"{value} de {goal}","card.goal_percent":"{value} da meta","card.no_records":"Sem registos hoje","card.next_feeding":"Pr\xF3xima refei\xE7\xE3o {time}","card.feed":"Alimentar","card.portions":"Por\xE7\xF5es","card.portion":"por\xE7\xE3o","card.portions_unit":"por\xE7\xF5es","card.grams":"\u2248 {grams} g","card.no_feeder":"Escolha um comedouro ou as suas entidades","card.device_not_found":"Este comedouro j\xE1 n\xE3o existe","label.bowl":"Na tigela","label.eaten":"Comido hoje","label.progress":"Programa","label.eaten_of":"Comido de {goal}","label.goal":"Meta de hoje","label.next":"Pr\xF3xima refei\xE7\xE3o","label.state":"Estado","day.pending":"Programada","day.dispensed":"Dispensada","day.skipped":"Ignorada hoje","day.failed":"Falhou","day.food_stuck":"Comida encravada","day.out_of_food":"Sem comida","day.bowl_full":"Tigela cheia","day.interrupted_by_update":"Interrompida por uma atualiza\xE7\xE3o","day.app":"Dispensada \xE0 dist\xE2ncia","day.button":"Dispensada \xE0 m\xE3o","day.meal":"Comeu","editor.source":"Origem dos dados","editor.source.device":"Comedouro","editor.source.entities":"Entidades","editor.device":"Comedouro","editor.entities":"Entidades","editor.entities.status":"Estado","editor.entities.bowl":"Comida na tigela","editor.entities.eaten":"Comida ingerida hoje","editor.entities.goal":"Meta de comida de hoje","editor.entities.goal_helper":"Um sensor ou um n\xFAmero seu, em gramas","editor.entities.progress":"Progresso do programa","editor.entities.next":"Pr\xF3xima refei\xE7\xE3o","editor.entities.next_helper":"Um calend\xE1rio ou um sensor de data e hora","editor.entities.log":"Registo de alimenta\xE7\xE3o","editor.entities.log_helper":"Opcional, para o gr\xE1fico. Sem ele, o gr\xE1fico usa o hist\xF3rico da comida ingerida hoje","editor.entities.plan":"Refei\xE7\xF5es programadas","editor.entities.plan_helper":"Opcional, para as refei\xE7\xF5es do dia: o sensor das refei\xE7\xF5es restantes hoje","editor.entities.portions":"Por\xE7\xF5es a dispensar","editor.entities.feed":"Bot\xE3o para alimentar","editor.entities.problems":"Alertas","editor.entities.problems_helper":"Mostrados enquanto est\xE3o ativos","editor.layout":"Esquema","editor.layout.tile":"Mosaico","editor.layout.overview":"Resumo","editor.layout.dial":"Circular","editor.layout.graph":"Gr\xE1fico","editor.layout.day":"Plano do dia","editor.displayed_elements":"Elementos vis\xEDveis","editor.element.icon":"\xCDcone","editor.element.name":"Nome","editor.element.state":"Estado e alertas","editor.element.bowl":"Comida na tigela","editor.element.eaten":"Comida ingerida hoje","editor.element.goal":"Meta de comida","editor.element.progress":"Progresso do programa","editor.element.next":"Pr\xF3xima refei\xE7\xE3o","editor.element.graph":"Gr\xE1fico do dia","editor.element.plan":"Refei\xE7\xF5es do dia","editor.element.meals":"O que o seu animal comeu","editor.element.portions":"Por\xE7\xF5es","editor.element.feed":"Bot\xE3o para alimentar","editor.goal_entity":"Outra meta de comida","editor.goal_entity_helper":"Por predefini\xE7\xE3o, a comida programada para hoje","editor.dial_value":"O arco mede","editor.dial_value.goal":"Meta de comida","editor.dial_value.progress":"Programa","editor.style":"Estilo","editor.appearance":"Moldura","editor.appearance.card":"Cart\xE3o","editor.appearance.plain":"Sem moldura, como o more-info","editor.controls":"Controlos","editor.portions_control":"Controlo das por\xE7\xF5es","editor.portions_control.buttons":"Bot\xF5es","editor.portions_control.select":"Segmentos","editor.portions_control.slider":"Controlo deslizante","editor.action_name":"Texto do bot\xE3o"};var V3={...i2,"card.name":"Alimentador","card.description":"Comida na tigela, comida consumida hoje e um bot\xE3o para alimentar seu pet.","card.progress":"{value} da programa\xE7\xE3o","card.no_records":"Sem registros hoje","card.no_feeder":"Escolha um alimentador ou suas entidades","card.device_not_found":"Este alimentador n\xE3o existe mais","label.progress":"Programa\xE7\xE3o","label.state":"Status","day.skipped":"Pulada hoje","day.food_stuck":"Comida presa","editor.source.device":"Alimentador","editor.device":"Alimentador","editor.entities.status":"Status","editor.entities.eaten":"Comida consumida hoje","editor.entities.progress":"Progresso da programa\xE7\xE3o","editor.entities.log":"Registro de alimenta\xE7\xE3o","editor.entities.log_helper":"Opcional, para o gr\xE1fico. Sem ele, o gr\xE1fico usa o hist\xF3rico da comida consumida hoje","editor.layout":"Layout","editor.layout.tile":"Bloco","editor.element.state":"Status e alertas","editor.element.eaten":"Comida consumida hoje","editor.element.progress":"Progresso da programa\xE7\xE3o","editor.element.meals":"O que seu pet comeu","editor.goal_entity_helper":"Por padr\xE3o, a comida programada para hoje","editor.dial_value.progress":"Programa\xE7\xE3o","editor.controls":"Controles","editor.portions_control":"Controle das por\xE7\xF5es","editor.portions_control.slider":"Controle deslizante"};var L3={de:X5,en:N2,es:J5,fr:C3,it:H3,pt:i2,"pt-BR":V3},T0=()=>(document.querySelector("home-assistant")?.hass?.language??document.documentElement.lang)||"en",h=(H,C,V={})=>{let L=H?.language??T0();return(L3[L]??L3[L.split("-")[0]]??N2)[C].replace(/\{(\w+)\}/g,(e,r)=>String(V[r]??""))};var l=({config:H},C)=>c(H,C),p=({hass:H},C,V)=>h(H,C,V),Y=({host:H},C)=>V=>{V.stopPropagation(),Y5(H,C)};var _1="\u2014",T=(H,C)=>{let{hass:V,feeder:L}=H,M=m(V,L.entities[C]);if(!(!M||!l(H,C)))return{stateObj:M,text:B(M)?V.formatEntityState(M):_1}},x1=({hass:H},C)=>{if(!B(C))return{value:_1};let V=H.formatEntityStateToParts(C),L=M=>V.filter(e=>e.type===M).map(e=>e.value).join("");return{value:L("value"),unit:L("unit")||void 0}},r1=H=>{let C=m(H.hass,H.feeder.entities.goal);return l(H,"goal")&&D2(C)?C:void 0},a2=H=>{let C=r1(H);return C?p(H,"label.eaten_of",{goal:H.hass.formatEntityState(C)}):p(H,"label.eaten")},X=H=>{let{notice:C,next:V,main:L,entities:M}=H.feeder;return C&&l(H,"state")?C:V&&l(H,"next")?p(H,"card.next_feeding",{time:V}):l(H,"state")&&M.status?H.hass.formatEntityState(L):void 0},A2=({hass:H},C)=>H.entities[C.entity_id]?.platform===K,v1=(H,C)=>!C||A2(H,C)?void 0:H.hass.entities[C.entity_id]?.icon??C.attributes.icon??"mdi:bowl-mix";var M3=(H,{stateObj:C,value:V})=>A2(H,C)?p(H,"card.grams",{grams:V*b5}):void 0,e3=(H,{stateObj:C,value:V})=>A2(H,C)?p(H,V===1?"card.portion":"card.portions_unit"):x1(H,C).unit,F0=(H,C)=>{let{hass:V,dispenser:L}=H,{value:M,min:e,max:r,stateObj:t}=C,o=t.state==="unavailable",A=i=>a`
    <ha-outlined-icon-button
      .label=${V.localize(`ui.components.number-buttons.${i>0?"increment":"decrement"}`)}
      .disabled=${o||(i>0?M>=r:M<=e)}
      @click=${()=>L.step(C,i)}
    >
      <ha-svg-icon .path=${i>0?U5:$5}></ha-svg-icon>
    </ha-outlined-icon-button>
  `,n=M3(H,C);return a`
    <div class="portions">
      <div class="stepper">
        ${A(-1)}
        <div class="amount" aria-live="polite">
          ${M} ${e3(H,C)}
          ${n?a`<small>${n}</small>`:d}
        </div>
        ${A(1)}
      </div>
    </div>
  `},R0=(H,{legend:C,stepper:V})=>{let{hass:L,portions:M,dispenser:e}=H;if(!M)return d;let r=$(H.config);if(r==="buttons"&&V)return F0(H,M);let{value:t,min:o,max:A,step:n,stateObj:i}=M,s=i.state==="unavailable",v=p(H,"card.portions"),w=e3(H,M),$1=[t,w].filter(Boolean).join(" "),S1=M3(H,M),v2=r==="slider"?[$1,S1]:[S1],S=F=>{F.stopPropagation(),F.detail.value!==void 0&&e.choose(Number(F.detail.value))};return a`
    <div class="portions">
      ${C&&r!=="buttons"?a`
              <div class="legend">
                <span>${v}</span>
                <span>${v2.filter(Boolean).join(" \xB7 ")}</span>
              </div>
            `:d}
      ${r==="buttons"?a`
              <ha-control-number-buttons
                .label=${v}
                .value=${t}
                .min=${o}
                .max=${A}
                .step=${n}
                .unit=${w}
                .locale=${L.locale}
                .disabled=${s}
                @value-changed=${S}
              ></ha-control-number-buttons>
            `:r==="slider"?a`
                <ha-control-slider
                  show-handle
                  .label=${v}
                  .value=${t}
                  .min=${o}
                  .max=${A}
                  .step=${n}
                  .unit=${w}
                  .locale=${L.locale}
                  .disabled=${s}
                  @value-changed=${S}
                ></ha-control-slider>
              `:a`
                <ha-control-select
                  .label=${v}
                  .value=${String(t)}
                  .options=${P5(M).map(F=>({value:String(F),label:String(F)}))}
                  .disabled=${s}
                  @value-changed=${S}
                ></ha-control-select>
              `}
    </div>
  `},E0=(H,{legend:C})=>{let{hass:V,config:L,feeder:M,portions:e,dispenser:r}=H,t=m(V,M.entities.feed);if(!t||!l(H,"feed"))return d;let o=$(L)==="slider"&&!C?e:void 0,A=n=>{n.stopPropagation();let i=n.currentTarget;r.feed(i.querySelector("ha-action-result"))};return a`
    <ha-control-button
      class="feed"
      .disabled=${t.state==="unavailable"||M.dispensing}
      @click=${A}
    >
      <ha-action-result>
        <span class="label">
          <ha-state-icon .stateObj=${t}></ha-state-icon>
          ${L.action_name||p(H,"card.feed")}${o?` (${o.value})`:d}
        </span>
      </ha-action-result>
    </ha-control-button>
  `},E=(H,C={})=>{let V=R0(H,C),L=E0(H,C);return V===d&&L===d?d:a`<div class="controls">${V}${L}</div>`},r3=Z`
  @layer feeder {
    .portions > *:not(.legend),
    .feed {
      pointer-events: auto;
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .controls > * {
      flex: 1 1 130px;
      min-width: 0;
    }
    ha-control-number-buttons {
      --control-number-buttons-border-radius: var(--feature-border-radius);
      --control-number-buttons-focus-color: var(--feature-color);
    }
    ha-control-select {
      --control-select-color: var(--feature-color);
      --control-select-padding: 0;
      --control-select-thickness: var(--feature-height);
      --control-select-border-radius: var(--feature-border-radius);
      --control-select-button-border-radius: var(--feature-border-radius);
    }
    ha-control-slider {
      --control-slider-color: var(--feature-color);
      --control-slider-background: var(--feature-color);
      --control-slider-background-opacity: 0.2;
      --control-slider-thickness: var(--feature-height);
      --control-slider-border-radius: var(--feature-border-radius);
    }
    .feed {
      width: auto;
      height: var(--feature-height);
      --control-button-border-radius: var(--feature-border-radius);
      --control-button-focus-color: var(--feature-color);
      --control-button-background-color: var(
        --feeder-button-color,
        var(--feature-color)
      );
    }
    .feed .label {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-width: 0;
      white-space: nowrap;
    }
    .feed ha-state-icon {
      color: var(--feeder-button-color, var(--feature-color));
    }
    .feed[disabled] ha-state-icon {
      color: inherit;
    }

    .stepper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }
    .stepper ha-outlined-icon-button {
      --ha-icon-button-size: 48px;
    }
    .stepper .amount {
      min-width: 104px;
      text-align: center;
      font-size: var(--ha-font-size-l);
      line-height: 24px;
      font-weight: var(--ha-font-weight-medium);
    }
    .stepper .amount small {
      display: block;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      font-weight: var(--ha-font-weight-normal);
      color: var(--secondary-text-color);
    }
    @container (max-width: 240px) {
      .stepper {
        justify-content: space-between;
        gap: 0;
      }
      .stepper ha-outlined-icon-button {
        --ha-icon-button-size: 36px;
      }
      .stepper .amount {
        min-width: 0;
        font-size: var(--ha-font-size-m);
        line-height: 20px;
        white-space: nowrap;
      }
    }
  }
`;var t3=H=>{let{hass:C,feeder:V}=H,L=r1(H),M=r2(m(C,V.entities.eaten),L);return!L||M===void 0?d:a`
    <button type="button" class="goal" @click=${Y(H,L.entity_id)}>
      <span class="legend">
        <span>${p(H,"label.goal")}</span>
        <span>
          ${p(H,"card.percent_of_goal",{value:e2(C,M),goal:C.formatEntityState(L)})}
        </span>
      </span>
      <span class="track">
        <span
          class="fill"
          style=${e1({width:`${Math.min(100,M)}%`})}
        ></span>
      </span>
    </button>
  `},o3=Z`
  @layer feeder {
    .goal {
      padding: 0;
    }
    .track {
      display: block;
      height: 8px;
      margin: 0 4px;
      border-radius: 4px;
      overflow: hidden;
      background: color-mix(
        in srgb,
        var(--feeder-goal-color, var(--tile-color)) 20%,
        transparent
      );
    }
    .fill {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: var(--feeder-goal-color, var(--tile-color));
      transition: width 300ms ease-in-out;
    }
    @media (prefers-reduced-motion: reduce) {
      .fill {
        transition: none;
      }
    }
  }
`;var i3=({host:H,hass:C,config:V},L,M)=>{let e=l1(g(C,V));q5(H,{entity:e,...M},L.detail.action)},$2=H=>C=>{let{tap_action:V,hold_action:L,double_tap_action:M}=H.config;i3(H,C,{tap_action:V,hold_action:L,double_tap_action:M})},_0=H=>C=>{let{config:V}=H;if(C.stopPropagation(),C.detail.action==="tap"&&!q(V.icon_tap_action)){$2(H)(C);return}i3(H,C,{tap_action:V.icon_tap_action,hold_action:V.icon_hold_action,double_tap_action:V.icon_double_tap_action})},a3=H=>{let{tap_action:C,hold_action:V,double_tap_action:L}=H;return!C||[C,V,L].some(q)},A3=({hold_action:H,double_tap_action:C})=>({hasHold:q(H),hasDoubleClick:q(C)}),d2=H=>{let{config:C,feeder:V}=H;return a3(C)?a`
    <div
      class="background"
      role="button"
      tabindex="0"
      aria-label=${V.name}
      @action=${$2(H)}
      ${j5(A3(C))}
    >
      <ha-ripple></ha-ripple>
    </div>
  `:d},W2=H=>{let{hass:C,config:V,feeder:L}=H,{entities:M,main:e,alert:r,dispensing:t}=L,o=r||t,A=m(C,M.bowl)??e;return a`
    <ha-state-icon
      slot="icon"
      class="icon"
      .icon=${o?void 0:V.icon??v1(H,A)}
      .stateObj=${r?.stateObj??(t?e:A)}
    ></ha-state-icon>
  `},D0=H=>{let{config:C,feeder:V}=H;return a`
    <ha-tile-icon
      slot="icon"
      .interactive=${!C.icon_tap_action||[C.icon_tap_action,C.icon_hold_action,C.icon_double_tap_action].some(q)}
      .accessibleLabel=${V.name}
      .actionHandlerOptions=${{hasHold:q(C.icon_hold_action),hasDoubleClick:q(C.icon_double_tap_action)}}
      @action=${_0(H)}
    >
      ${W2(H)}
      ${V.alert?a`
              <ha-tile-badge>
                <ha-svg-icon .path=${_5}></ha-svg-icon>
              </ha-tile-badge>
            `:d}
    </ha-tile-icon>
  `},Z1=(H,C,V)=>{let{config:L,feeder:M}=H,e=l(H,"name")?M.name:void 0,r=l(H,"icon");return!r&&!e&&!C?a`<div class="content bare">${V}</div>`:a`
    <ha-tile-container
      style=${`--natural-height:${H.naturalHeight}px`}
      .fixedInfoHeight=${H.fixedHeight}
      .interactive=${a3(L)}
      .actionHandlerOptions=${A3(L)}
      @action=${$2(H)}
    >
      ${r?D0(H):d}
      <ha-tile-info slot="info">
        ${e?a`<span slot="primary">${e}</span>`:d}
        ${C?a`<span slot="secondary">${C}</span>`:d}
      </ha-tile-info>
      <div slot="features" class="content">${V}</div>
    </ha-tile-container>
  `},d3=Z`
  @layer feeder {
    ha-tile-icon {
      --tile-icon-color: var(--tile-color);
    }
    .alert ha-tile-icon {
      --tile-icon-color: var(--feeder-alert-color);
    }
    ha-tile-badge {
      position: absolute;
      top: 3px;
      inset-inline-end: 3px;
      --tile-badge-background-color: var(--feeder-alert-color);
    }
    .dispensing .icon {
      animation: pulse 2s ease-in-out infinite;
    }
    @keyframes pulse {
      50% {
        opacity: 0.4;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .dispensing .icon {
        animation: none;
      }
    }

    /* Height to spare, as in a popup, goes around the content, not into it. */
    .bare {
      flex: 1;
      min-height: 0;
      padding: 12px;
      justify-content: center;
    }
    :is(.tile, .overview).fixed-height:not(.has-day) {
      justify-content: center;
    }
    :is(.tile, .overview).fixed-height:not(.has-day) ha-tile-container {
      flex: 0 1 var(--natural-height);
    }

    /* The background takes the taps; only the controls stay above it. */
    .background {
      position: absolute;
      inset: 0;
      overflow: hidden;
      outline: none;
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      -webkit-tap-highlight-color: transparent;
      --ha-ripple-color: var(--tile-color);
      --ha-ripple-hover-opacity: 0.04;
      --ha-ripple-pressed-opacity: 0.12;
    }
    .background[role="button"] {
      cursor: pointer;
    }
  }
`;var n3={pending:E5,dispensed:R5,manual:K5,failed:F5,skipped:W5,meal:G5},N0=["food_stuck","out_of_food","bowl_full","interrupted_by_update"],p3=H=>{let C=N0.find(V=>V===H);return C?`day.${C}`:"day.failed"},$0={app:"day.app",button:"day.button"},W0=12e4,m3=H=>Array.isArray(H)?H:[],I0=H=>m3(H?.attributes.feedings).map(({time:C,portions:V,state:L,result:M})=>{let e=["pending","dispensed","skipped"].find(r=>r===L);return{kind:e??"failed",time:new Date(C??NaN),label:e?`day.${e}`:p3(M),portions:V,stateObj:H}}),G0=H=>m3(H?.attributes.records).map(({time:C,type:V,grams:L,portions:M,source:e,result:r})=>{let t={time:new Date(C??NaN),stateObj:H};if(V==="meal")return{...t,kind:"meal",label:"day.meal",grams:L??0};let o={portions:M??void 0};if(r&&r!=="ok")return{...t,...o,kind:"failed",label:p3(r)};let A=$0[e??""];return{...t,...o,kind:A?"manual":"dispensed",label:A??"day.dispensed"}}),l3=(H,C,V)=>{let L=V.plan?I0(m(H,C.plan)):[],M=G0(m(H,C.log)).filter(e=>e.kind==="meal"?V.meals:V.plan&&(e.kind==="manual"||!L.some(({time:r})=>Math.abs(r.getTime()-e.time.getTime())<=W0)));return[...L,...M].filter(({time:e})=>!isNaN(e.getTime())).sort((e,r)=>r.time.getTime()-e.time.getTime())};var _=H=>H.reduce((C,V)=>C+V+12,0),I2=H=>Math.max(1,Math.ceil((H+8)/64)),x3=H=>H*64-8;var Z3=28,U0=(H,{grams:C,portions:V})=>C!==void 0?`${C} g`:V?`${V} ${p(H,V===1?"card.portion":"card.portions_unit")}`:"",J=H=>{let{hass:C,feeder:V}=H,L=l(H,"plan"),M=l(H,"meals");if(!L&&!M)return d;let e=l3(C,V.entities,{plan:L,meals:M});return e.length?a`
    <div class="entries" style=${`--entries:${e.length}`}>
      ${e.map(r=>{let t=p(H,r.label);return a`
          <button
            type="button"
            class="entry ${r.kind}"
            title=${t}
            @click=${Y(H,r.stateObj.entity_id)}
          >
            <span class="time">${R1(C,r.time)}</span>
            <ha-svg-icon .path=${n3[r.kind]}></ha-svg-icon>
            <span class="label">${t}</span>
            <span class="value">${U0(H,r)}</span>
          </button>
        `})}
    </div>
  `:a`<p class="empty">${p(H,"card.no_records")}</p>`},s3=({has:H})=>H("plan","meals")?{height:5*Z3+12,minHeight:2*Z3+12}:{height:0},u3=Z`
  @layer feeder {
    ha-card.has-day {
      --feeder-list-height: 240px;
    }
    ha-card.has-day .content {
      justify-content: flex-start;
    }
    .entries {
      flex: none;
      max-height: var(--feeder-list-height);
      display: grid;
      grid-template-columns: auto auto 1fr auto;
      grid-auto-rows: 28px;
      column-gap: 12px;
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      pointer-events: auto;
    }
    /* The header keeps its height and the list takes what is left. */
    .has-day.fixed-height [slot="features"] {
      flex: 1000 1 auto;
    }
    .has-day.fixed-height .entries {
      flex: 1 1 0;
      min-height: 56px;
      max-height: calc(var(--entries) * 28px);
    }
    p.empty {
      flex: 1;
      margin: 0;
      padding: 0 4px;
      color: var(--secondary-text-color);
    }
    .entry {
      display: grid;
      grid-template-columns: subgrid;
      grid-column: 1 / -1;
      align-items: center;
      padding: 0 4px;
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      text-align: start;
      --mdc-icon-size: 18px;
    }
    .entry .time {
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
    }
    /* What is still to come stands out from what already happened. */
    .entry:not(.pending, .failed) {
      color: var(--secondary-text-color);
    }
    .entry.pending {
      font-weight: var(--ha-font-weight-medium);
    }
    .entry .label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .entry .value {
      text-align: end;
      white-space: nowrap;
    }
    .entry ha-svg-icon {
      color: var(--secondary-text-color);
    }
    .entry.dispensed ha-svg-icon,
    .entry.manual ha-svg-icon {
      color: var(--tile-color);
    }
    .entry.failed ha-svg-icon {
      color: var(--feeder-error-color, var(--error-color));
    }
    .entry.skipped .value {
      text-decoration: line-through;
    }
    @container (max-width: 240px) {
      .entries {
        grid-template-columns: auto auto 1fr;
        column-gap: 8px;
      }
      .entry .label {
        display: none;
      }
    }
  }
`;var S3=["bowl","eaten","progress"],n2=(H,{goal:C=!1}={})=>{let V=S3.flatMap(L=>{let M=T(H,L);return M?[{element:L,...M}]:[]});return V.length?a`
    <div class="metrics">
      ${V.map(({element:L,stateObj:M,text:e})=>a`
          <button
            type="button"
            class="metric ${L}"
            @click=${Y(H,M.entity_id)}
          >
            <span class="value">${e}</span>
            <span class="label">
              ${L==="eaten"&&C?a2(H):p(H,`label.${L}`)}
            </span>
            <ha-ripple></ha-ripple>
          </button>
        `)}
    </div>
  `:d},p2=({has:H,narrow:C})=>{let V=H(...S3);return V?[C?V*24-4:44]:[]},c3=Z`
  @layer feeder {
    .metrics {
      display: flex;
      gap: 8px;
    }
    .metric {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      padding: 0 4px;
      text-align: start;
      overflow: hidden;
      --ha-ripple-color: var(--tile-color);
    }
    .metric span {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .metric .value {
      font-size: var(--ha-font-size-2xl);
      line-height: 28px;
    }
    .metric .label {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    @container (max-width: 240px) {
      .metrics {
        flex-direction: column;
        gap: 4px;
      }
      .metric {
        flex: none;
        display: flex;
        flex-direction: row-reverse;
        justify-content: space-between;
        gap: 8px;
      }
      .metric .value {
        flex: none;
        font-size: var(--ha-font-size-m);
        line-height: 20px;
      }
      .metric .label {
        line-height: 20px;
      }
    }
  }
`;var x=(H,C,V,L,M,e=Math.min(V,L)/2)=>`<rect x="${H}" y="${C}" width="${V}" height="${L}" rx="${e}" fill="INK" fill-opacity="${M}"/>`,G2=(H,C)=>`<path d="${H}" fill="none" stroke="INK" stroke-opacity="${C}" stroke-width="4" stroke-linecap="round"/>`,m2=x(8,8,12,12,.32)+x(24,9,28,4,.32)+x(24,16,42,3,.12);var z0=28,h3={render:H=>Z1(H,X(H),a`
        ${n2(H)} ${t3(H)} ${J(H)}
        ${E(H)}
      `),height:H=>({height:(H.has("icon","name","state","next")?56:12)+_([...p2(H),...H.has("goal")?[z0]:[],...H.controls])}),preview:x(8,8,26,5,.32)+x(8,17,78,4,.12)+x(8,17,52,4,.32)+[27,36,45].map((H,C)=>x(8,H,6,6,C?.32:.12)+x(18,H+1.5,34,3,.12)+x(72,H+1.5,14,3,.12)).join("")};var Q0=40,K0=20,j0=48,q0=H=>{let{hass:C,config:V,feeder:L}=H,{eaten:M,goal:e,progress:r}=L.entities,t=V.dial_value==="progress"?void 0:r2(m(C,M),m(C,e));if(t!==void 0)return{label:p(H,"label.goal"),text:p(H,"card.goal_percent",{value:e2(C,t)}),value:t};let o=p(H,"label.progress"),A=m(C,r);return B(A)?{label:o,text:`${o} ${C.formatEntityState(A)}`,value:Number(A.state)}:{label:o,text:`${o} ${_1}`}},Y0=H=>{let C=Number(H.state);return B(H)&&!isNaN(C)?a`
        <ha-big-number
          .value=${C}
          .unit=${H.attributes.unit_of_measurement}
          .formatOptions=${{maximumFractionDigits:0}}
        ></ha-big-number>
      `:a`<p>${_1}</p>`},X0=H=>{let C=T(H,"bowl"),V=T(H,"eaten"),L=V??C;return a`
    <div class="info">
      ${L?a`
              <p class="primary">
                ${V?a2(H):p(H,"label.bowl")}
              </p>
              ${Y0(L.stateObj)}
            `:d}
      ${V&&C?a`
              <p class="secondary">
                <ha-state-icon
                  .icon=${v1(H,C.stateObj)}
                  .stateObj=${C.stateObj}
                ></ha-state-icon>
                ${p(H,"card.in_bowl",{value:C.text})}
              </p>
            `:d}
    </div>
  `},O3={render:H=>{let C=q0(H),V=X(H);return a`
      ${d2(H)}
      <div class="content">
        ${l(H,"name")?a`<p class="title">${H.feeder.name}</p>`:d}
        <div class="gauge-area">
          <div class="gauge">
            <ha-control-circular-slider
              readonly
              .label=${C.label}
              .value=${C.value&&Math.min(100,C.value)}
              .min=${0}
              .max=${100}
            ></ha-control-circular-slider>
            ${X0(H)}
            ${l(H,"progress")?a`<div class="foot">${C.text}</div>`:d}
          </div>
        </div>
        ${V?a`<p class="state-line">${V}</p>`:d}
        ${J(H)}
        ${E(H,{legend:!0,stepper:!0})}
      </div>
    `},height:({has:H,narrow:C})=>{let V=(H("name")?Q0:12)+_([...H("state","next")?[K0]:[],...H("portions")?[j0]:[],...H("feed")?[42]:[]]);return{height:V+(C?150:230),minHeight:V+140}},styles:Z`
    @layer feeder {
      .dial .content {
        flex: 1;
        min-height: 0;
        padding: 12px;
        justify-content: center;
      }
      .dial .controls {
        flex-direction: column;
        flex-wrap: nowrap;
      }
      .dial .controls > * {
        flex: none;
      }
      /* The log shares the height with the dial. */
      .dial.fixed-height .entries {
        flex-basis: 140px;
      }
      .title {
        flex: none;
        margin: 0;
        padding: 0 18px;
        font-size: var(--ha-font-size-l);
        line-height: 24px;
        font-weight: var(--ha-font-weight-normal);
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .gauge-area {
        flex: 1 1 230px;
        min-height: 130px;
        /* No taller than the largest dial that fits: see .gauge */
        max-height: calc(min(100cqw, 320px) / 1.08);
        container-type: size;
        display: flex;
        align-items: flex-start;
        justify-content: center;
      }
      .gauge {
        position: relative;
        /* The arc leaves the bottom of its square empty. */
        width: min(100cqw, 108cqh, 320px);
        aspect-ratio: 1;
        flex: none;
        container-type: inline-size;
      }
      ha-control-circular-slider {
        width: 100%;
        --control-circular-slider-color: var(
          --feeder-dial-color,
          var(--tile-color)
        );
      }
      .alert ha-control-circular-slider {
        --control-circular-slider-color: var(--feeder-alert-color);
      }
      .gauge .info {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1.5cqw;
        font-size: clamp(12px, 6cqw, 16px);
        line-height: 1.4;
        --mdc-icon-size: 16px;
      }
      .gauge .info p {
        margin: 0;
        display: flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
      }
      .gauge .info .primary {
        font-weight: var(--ha-font-weight-medium);
      }
      .gauge ha-big-number {
        font-size: clamp(28px, 20cqw, 57px);
      }
      .gauge .foot {
        position: absolute;
        inset-inline: 0;
        bottom: 9%;
        text-align: center;
        font-size: var(--ha-font-size-s);
        line-height: 16px;
        color: var(--secondary-text-color);
      }
      @container (max-width: 190px) {
        .gauge .secondary ha-state-icon {
          display: none;
        }
      }
      .state-line {
        flex: none;
        margin: 0;
        text-align: center;
        font-size: var(--ha-font-size-m);
        line-height: 20px;
        color: var(--secondary-text-color);
      }
      .alert .state-line {
        color: var(--primary-text-color);
        font-weight: var(--ha-font-weight-medium);
      }
    }
  `,preview:G2("M34.3 38.7 A18 18 0 1 1 59.7 38.7",.12)+G2("M34.3 38.7 A18 18 0 0 1 47 8",.32)+x(39,23,16,6,.32)+x(8,46,78,8,.32,3)};var J0=40,C7=40,H7=110,V7=24,L7=H=>{let C=l(H,"icon"),V=l(H,"name");return!C&&!V?d:a`
    <div class="header">
      ${V?a`<span class="name">${H.feeder.name}</span>`:d}
      ${C?W2(H):d}
    </div>
  `},M7=(H,{value:C,unit:V})=>{let L=r1(H),M=L?p(H,"card.of_goal",{value:"",goal:H.hass.formatEntityState(L)}).trim():V??"";return a`
    <div class="reading">
      ${C}
      <span class="unit">
        ${p(H,"card.eaten_today",{value:M}).trim()}
      </span>
    </div>
  `},e7=(H,C)=>{let{hass:V,hours:L=[]}=H,M=Math.max(...L,1);return a`
    <div class="chart">
      <div class="bars" role="img" aria-label=${p(H,"label.eaten")}>
        ${L.map((e,r)=>a`
            <div
              class="bar"
              style=${e1({height:`${e/M*100}%`})}
              title=${`${E2(V,r)}: ${Math.round(e)} ${C}`}
            ></div>
          `)}
      </div>
      <div class="axis" aria-hidden="true">
        ${[0,6,12,18].map(e=>a`
            <span style=${e1({left:`${e/24*100}%`})}
              >${E2(V,e)}</span
            >
          `)}
      </div>
    </div>
  `},r7=H=>{let{hass:C,feeder:V}=H,{entities:L,notice:M,next:e,alert:r}=V,t=m(C,L.next),o=!!(e&&t&&l(H,"next"));if(l(H,"state")&&(M||!o)){let A=r?.stateObj??m(C,L.status);return A&&{stateObj:A,label:p(H,"label.state"),text:M??C.formatEntityState(A),alert:!!r}}return o?{stateObj:t,label:p(H,"label.next"),text:e}:void 0},t7=H=>{let C=T(H,"bowl"),V=T(H,"progress"),L=[C&&{...C,label:p(H,"label.bowl"),icon:v1(H,C.stateObj)},V&&{...V,label:p(H,"label.progress")},r7(H)].filter(M=>!!M);return L.length?a`
    <div class="rows">
      ${L.map(M=>a`
          <button
            type="button"
            class=${q1({row:!0,alert:!!M.alert})}
            @click=${Y(H,M.stateObj.entity_id)}
          >
            <ha-state-icon
              .icon=${M.icon}
              .stateObj=${M.stateObj}
            ></ha-state-icon>
            <span class="label">${M.label}</span>
            <span class="value">${M.text}</span>
          </button>
        `)}
    </div>
  `:d},f3={render:H=>{let C=T(H,"eaten"),V=C&&x1(H,C.stateObj);return a`
      ${d2(H)}
      <div class="content">
        ${L7(H)} ${V?M7(H,V):d}
        ${l(H,"graph")?e7(H,V?.unit??"g"):d}
        ${t7(H)} ${J(H)} ${E(H)}
      </div>
    `},height:({has:H,controls:C})=>({height:(H("icon","name")?J0:12)+(H("eaten")?C7:0)+_([...H("graph")?[H7]:[],...new Array(H("bowl","progress")+Math.min(1,H("state","next"))).fill(V7),...C])}),styles:Z`
    @layer feeder {
      .graph .content {
        flex: 1;
        min-height: 0;
        padding: 12px;
      }
      /* The log shares the height with the graph. */
      .graph.fixed-height .entries {
        flex-basis: 140px;
      }
      .header {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 0 4px;
        font-size: var(--ha-font-size-l);
        line-height: 24px;
        font-weight: var(--ha-font-weight-medium);
        color: var(--secondary-text-color);
      }
      .header .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .header .icon {
        margin-inline-start: auto;
        color: var(--tile-color);
      }
      .alert .header .icon {
        color: var(--feeder-alert-color);
      }
      .reading {
        flex: none;
        padding: 0 4px;
        font-size: var(--ha-font-size-3xl);
        line-height: 32px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .reading .unit {
        font-size: var(--ha-font-size-l);
        color: var(--secondary-text-color);
      }
      .chart {
        flex: 1 1 110px;
        min-height: 60px;
        display: flex;
        flex-direction: column;
        padding: 0 4px;
      }
      .bars {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: flex-end;
        gap: 2px;
        border-bottom: 1px solid var(--divider-color);
      }
      .bar {
        flex: 1;
        min-width: 0;
        border-radius: 3px 3px 0 0;
        background: var(--feeder-bar-color, var(--tile-color));
        transition: height 300ms ease-in-out;
        pointer-events: auto;
      }
      .axis {
        position: relative;
        height: 20px;
        font-size: var(--ha-font-size-s);
        line-height: 20px;
        color: var(--secondary-text-color);
      }
      .axis span {
        position: absolute;
        transform: translateX(-50%);
        white-space: nowrap;
      }
      .axis span:first-child {
        transform: none;
      }
      /* The hours go from left to right in every language. */
      .bars,
      .axis {
        direction: ltr;
      }
      .rows {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 24px;
        padding: 0 4px;
        font-size: var(--ha-font-size-m);
        line-height: 20px;
        text-align: start;
      }
      .row ha-state-icon {
        color: var(--state-icon-color);
        --mdc-icon-size: 22px;
      }
      .row.alert ha-state-icon {
        color: var(--feeder-alert-color);
      }
      .row .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      @container (max-width: 240px) {
        .axis span:nth-child(even) {
          display: none;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .bar {
          transition: none;
        }
      }
    }
  `,preview:x(8,8,26,5,.32)+[6,12,3,18,9,14,5,10].map((H,C)=>x(8+C*10,40-H,8,H,.32,1.5)).join("")+x(8,46,37,8,.12,3)+x(49,46,37,8,.32,3)};var o7=20,g3={render:H=>Z1(H,X(H),a`
        ${n2(H,{goal:!0})} ${J(H)}
        ${E(H,{legend:!0})}
      `),height:H=>{let{has:C,config:V}=H,L=$(V)==="buttons"?0:o7;return{height:(C("icon","name","state","next")?56:12)+_([...p2(H),...C("portions")?[42+L]:[],...C("feed")?[42]:[]])}},styles:Z`
    @layer feeder {
      .overview .controls {
        flex-direction: column;
        flex-wrap: nowrap;
      }
      .overview .controls > * {
        flex: none;
      }
    }
  `,preview:m2+[8,36,64].map(H=>x(H,25,18,5,.32)).join("")+[8,27.5,47,66.5].map(H=>x(H,35,17.5,8,.12,2)).join("")+x(8,46,78,8,.32,3)};var i7=(H,C)=>{let{hass:V}=H,L=r1(H);if(!L)return V.formatEntityState(C);let M=C.attributes.unit_of_measurement===L.attributes.unit_of_measurement;return p(H,"card.of_goal",{value:M?x1(H,C).value:V.formatEntityState(C),goal:V.formatEntityState(L)})},a7=[["bowl","card.in_bowl"],["eaten","card.eaten_today"],["progress","card.progress"]],A7=H=>{let{notice:C,next:V,unavailable:L}=H.feeder,M=[];if(C&&l(H,"state")&&M.push(C),!L){for(let[e,r]of a7){let t=T(H,e);if(!t)continue;let o=e==="eaten"&&B(t.stateObj)?i7(H,t.stateObj):t.text;M.push(p(H,r,{value:o}))}V&&l(H,"next")&&M.push(p(H,"card.next_feeding",{time:V}))}return M.length?M.join(" \xB7 "):X(H)},y3={render:H=>Z1(H,A7(H),a`${E(H)}`),height:({has:H,controls:C})=>({height:(H("icon","name","state","bowl","eaten","progress","next")?56:12)+_(C)}),preview:m2+x(8,42,37,10,.12,3)+x(49,42,37,10,.32,3)};var C1={tile:y3,overview:g3,dial:O3,graph:f3,day:h3};var d7=9,n7=H=>{let C=(...e)=>e.filter(r=>c(H,r)).length,V=H.grid_options?.columns,L=typeof V=="number"&&V<d7,M=C("portions","feed");return{config:H,has:C,narrow:L,controls:new Array(L?M:Math.min(1,M)).fill(42)}},b3=H=>{let C=n7(H),{height:V,minHeight:L}=C1[k(H)].height(C),M=s3(C);return{rows:I2(V+M.height),minRows:I2((L??V)+(M.minHeight??0))}},U2=H=>{let{rows:C,minRows:V}=b3(H);return{columns:12,min_columns:6,rows:C,min_rows:V}},k3=H=>x3(b3(H).rows);var p7=Z`
  @layer feeder {
    :host {
      display: block;
      height: 100%;
      --feature-height: 42px;
      --feature-border-radius: var(
        --ha-card-features-border-radius,
        var(--ha-border-radius-lg)
      );
    }
    ha-card {
      --tile-color: var(--feeder-color, var(--primary-color));
      --feeder-alert-color: var(--feeder-warning-color, var(--warning-color));
    }
    ha-card.error {
      --feeder-alert-color: var(--feeder-error-color, var(--error-color));
    }
    ha-card.unavailable {
      --tile-color: var(--state-unavailable-color);
    }
    ha-card {
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      transition:
        box-shadow 180ms ease-in-out,
        border-color 180ms ease-in-out;
      --feature-color: var(--tile-color);
    }
    @media (prefers-reduced-motion: reduce) {
      ha-card {
        transition: none;
      }
    }
    ha-card:has(ha-tile-container[focused]),
    ha-card:has(> .background:focus-visible) {
      border-color: var(--tile-color);
      box-shadow:
        var(--ha-card-box-shadow, 0 0 0 0 transparent),
        0 0 0 1px var(--tile-color);
    }
    ha-card.plain {
      --ha-card-background: transparent;
      --ha-card-border-width: 0px;
      background: none;
      border: none;
      box-shadow: none;
      border-radius: 0;
    }

    /* Everything below the header, or the whole card without one. */
    .content {
      container-type: inline-size;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      box-sizing: border-box;
      pointer-events: none;
    }
    ha-card.plain .content {
      padding-inline: 0;
    }

    /* The readings are buttons that open their entity. */
    :where(.content button) {
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      color: inherit;
      cursor: pointer;
      outline: none;
      pointer-events: auto;
    }
    .content button:focus-visible {
      box-shadow: 0 0 0 2px var(--tile-color);
    }

    .legend {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      white-space: nowrap;
      padding: 0 4px 4px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .legend span:first-child {
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
`,P3=[p7,d3,r3,c3,o3,u3,...Object.values(C1).flatMap(({styles:H})=>H??[])];var m7=["entities","devices","locale","localize","formatEntityState","formatEntityStateToParts","formatEntityName"],l7=async()=>{if(customElements.get("ha-form"))return;await window.loadCardHelpers?.(),await customElements.get("hui-tile-card")?.getConfigElement?.()},x7=(H,C)=>H.config.state==="NOT_RUNNING"?H.localize("ui.panel.lovelace.warning.starting"):m1(g(H,C)).length?H.localize("ui.card.common.entity_not_found"):C.device&&!H.devices[C.device]?h(H,"card.device_not_found"):h(H,"card.no_feeder"),w3,B3,T3,F3,R3,P,z2,Q2,K2,j2,I=class extends(R3=R,F3=[M1({attribute:!1})],T3=[M1({attribute:!1})],B3=[B1()],w3=[B1()],R3){constructor(){super(...arguments);U(this,z2,O(P,8,this)),O(P,11,this);U(this,Q2,O(P,12,this)),O(P,15,this);U(this,K2,O(P,16,this)),O(P,19,this);U(this,j2,O(P,20,this,0)),O(P,23,this);D(this,"_dispenser",new o2(this,()=>this._changed()));D(this,"_hours",new t2(()=>this._changed()))}static async getConfigElement(){return await l7(),document.createElement(T1)}static getStubConfig(V){let L=M2(V);return L?{layout:"tile",device:L}:{layout:"tile",entities:{}}}setConfig(V){if(!V)throw new Error("Invalid configuration");L2(V),this._config=V}getCardSize(){return this._config?Number(U2(this._config).rows):2}getGridOptions(){return this._config?U2(this._config):{}}shouldUpdate(V){if(V.size>1||!V.has("hass"))return!0;let L=V.get("hass"),{hass:M,_config:e}=this;return!L||!M||!e?!0:m7.some(r=>L[r]!==M[r])||m1(g(M,e)).some(r=>L.states[r]!==M.states[r])}willUpdate(){let{hass:V,_config:L}=this;if(!V||!L)return;let M=g(V,L);this._dispenser.settle(m(V,M.portions)),c(L,"graph")&&this._hours.update(V,M)}render(){let{hass:V,_config:L}=this;if(!V||!L)return d;let M=B5(V,L);if(!M)return a`<hui-warning>${x7(V,L)}</hui-warning>`;let{alert:e,dispensing:r,unavailable:t,entities:o}=M,A=k(L),n=this.layout==="grid"&&L.grid_options?.rows!=="auto";return a`
      <ha-card
        role="group"
        aria-label=${M.name}
        class=${q1({[A]:!0,plain:L.appearance==="plain","fixed-height":n,"has-day":c(L,"plan")||c(L,"meals"),alert:!!e,error:e?.severity==="error",dispensing:r,unavailable:t})}
        style=${e1({"--feeder-color":L.color?O5(L.color):void 0})}
      >
        ${C1[A].render({host:this,hass:V,config:L,feeder:M,portions:c(L,"portions")?this._dispenser.read(m(V,o.portions)):void 0,dispenser:this._dispenser,hours:this._hours.hours,fixedHeight:n,naturalHeight:k3(L)})}
      </ha-card>
    `}_changed(){this._revision+=1}};P=W1(R3),z2=new WeakMap,Q2=new WeakMap,K2=new WeakMap,j2=new WeakMap,G(P,4,"hass",F3,I,z2),G(P,4,"layout",T3,I,Q2),G(P,4,"_config",B3,I,K2),G(P,4,"_revision",w3,I,j2),h1(P,I),D(I,"styles",P3);customElements.get(p1)||customElements.define(p1,I);var E3=(H,C)=>{let[V,L,M]=C?["#1C1C1C","white",.24]:["white","black",.12],e=C1[H].preview.replaceAll("INK",L).replace(/opacity="([\d.]+)"/g,(r,t)=>C?`opacity="${Number(t)===.12?.24:.48}"`:r);return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="94" height="60" viewBox="0 0 94 60" fill="none"><rect width="94" height="60" rx="8" fill="${V}"/><rect x="0.5" y="0.5" width="93" height="59" rx="7.5" stroke="${L}" stroke-opacity="${M}"/>${e}</svg>`)}`},_3=H=>({src:E3(H,!1),src_dark:E3(H,!0)});var l2=H=>!H.device&&H.entities?"entities":"device",N3=H=>V2(k(H)).filter(C=>c(H,C)),Y2=(H,C)=>{let V=g(H,C),L=l1(V);return{...C,source:l2(C),layout:k(C),appearance:C.appearance??"card",dial_value:C.dial_value??"goal",portions_control:$(C),displayed_elements:N3(C),...L?{entity:L,icon_entity:V.bowl??L}:{}}},Z7=H=>H==null||H===""||Array.isArray(H)&&!H.length,q2=H=>Object.fromEntries(Object.entries(H).filter(([,C])=>!Z7(C))),s7=(H,C,V)=>{let{device:L,entities:M,goal_entity:e,...r}=C;if(V==="entities")return{...r,entities:g(H,{...r,device:L,goal_entity:e})};let t=m1(M??{}).map(A=>F1(H,A)).find(Boolean)??M2(H);if(!t)return r;let o=M?.goal;return{...r,device:t,...o&&!F1(H,o)?{goal_entity:o}:{}}},u7=["type","layout","device","entities","goal_entity","name","icon","color","appearance"],S7=H=>({...Object.fromEntries(u7.flatMap(C=>C in H?[[C,H[C]]]:[])),...H}),$3=(H,C,V)=>{let{source:L,displayed_elements:M,...e}=V;delete e.entity,delete e.icon_entity;let r=q2(e);r.entities&&(r.entities=q2(r.entities)),L!==l2(C)&&(r=s7(H,r,L));let t=k(r),o=N3(C);if(t===k(C))for(let A of V2(t)){let n=M.includes(A);n!==o.includes(A)&&(n===F2(t,A)?delete r[`show_${A}`]:r[`show_${A}`]=n)}return V.portions_control===$(C)?r.portions_control=C.portions_control:V.portions_control===$({...r,portions_control:void 0})&&delete r.portions_control,r.appearance==="card"&&delete r.appearance,r.dial_value==="goal"&&delete r.dial_value,t==="tile"&&!C.layout&&delete r.layout,S7(q2(r))},N1=["sensor","number","input_number"],c7=[["status",{filter:{domain:["sensor","binary_sensor"]}}],["bowl",{filter:{domain:N1}}],["eaten",{filter:{domain:N1}}],["goal",{filter:{domain:N1}}],["progress",{filter:{domain:N1}}],["next",{filter:[{domain:"calendar"},{domain:"sensor",device_class:"timestamp"}]}],["log",{filter:{domain:"sensor"}}],["plan",{filter:{domain:"sensor"}}],["portions",{filter:{domain:["number","input_number"]}}],["feed",{filter:{domain:["button","input_button","script","scene"]}}],["problems",{multiple:!0,filter:{domain:"binary_sensor"}}]],h7={entity_id:"entity",area_id:"area"},u1=(H,C)=>({name:H,selector:{ui_action:{default_action:C}},context:h7}),D3=H=>({src:`/static/images/form/${H}.svg`,src_dark:`/static/images/form/${H}_dark.svg`}),O7={buttons:"feature_style_buttons",select:"feature_style_segments",slider:"feature_style_slider"},f7={card:"markdown_card",plain:"markdown_text_only"},W3=(H,C)=>{let V=t=>h(H,t),L=k(C),M=["tile","overview","day"].includes(L),e=c(C,"goal")||L==="dial"&&C.dial_value!=="progress",r=[...c(C,"portions")?[{name:"portions_control",required:!0,selector:{select:{mode:"box",options:X1.map(t=>({value:t,label:V(`editor.portions_control.${t}`),image:D3(O7[t])}))}}}]:[],...c(C,"feed")?[{name:"action_name",selector:{text:{}}}]:[]];return[{name:"source",required:!0,selector:{button_toggle:{options:["device","entities"].map(t=>({value:t,label:V(`editor.source.${t}`)}))}}},l2(C)==="device"?{name:"device",selector:{device:{filter:{integration:K}}}}:{name:"entities",type:"expandable",expanded:!0,iconPath:z5,schema:c7.map(([t,o])=>({name:t,selector:{entity:o}}))},{name:"layout",required:!0,selector:{select:{mode:"box",box_max_columns:2,options:n1.map(t=>({value:t,label:V(`editor.layout.${t}`),image:_3(t)}))}}},{name:"content",type:"expandable",flatten:!0,iconPath:Q5,schema:[{name:"name",selector:{entity_name:{default_name:{type:"device"}}},context:{entity:"entity"}},{name:"displayed_elements",selector:{select:{mode:"list",multiple:!0,options:V2(L).map(t=>({value:t,label:V(`editor.element.${t}`)}))}}},...L==="dial"?[{name:"dial_value",required:!0,selector:{button_toggle:{options:J1.map(t=>({value:t,label:V(`editor.dial_value.${t}`)}))}}}]:[],...e&&l2(C)==="device"?[{name:"goal_entity",selector:{entity:{filter:{domain:N1}}}}]:[]]},{name:"style",type:"expandable",flatten:!0,iconPath:I5,schema:[{name:"",type:"grid",schema:[...c(C,"icon")?[{name:"icon",selector:{icon:{}},context:{icon_entity:"icon_entity"}}]:[],{name:"color",selector:{ui_color:{default_color:"primary"}}}]},{name:"appearance",required:!0,selector:{select:{mode:"box",options:C2.map(t=>({value:t,label:V(`editor.appearance.${t}`),image:D3(f7[t])}))}}}]},...r.length?[{name:"controls",type:"expandable",flatten:!0,iconPath:D5,schema:r}]:[],{name:"interactions",type:"expandable",flatten:!0,iconPath:N5,schema:[u1("tap_action","more-info"),...M?[{name:"",type:"divider"},u1("icon_tap_action","more-info")]:[],{name:"",type:"optional_actions",flatten:!0,schema:[u1("hold_action","none"),...M?[u1("icon_hold_action","none")]:[],u1("double_tap_action","none"),...M?[u1("icon_double_tap_action","none")]:[]]}]}]},g7={name:"generic.name",icon:"generic.icon",color:"tile.color",content:"generic.content",interactions:"generic.interactions",tap_action:"generic.tap_action",hold_action:"generic.hold_action",double_tap_action:"generic.double_tap_action",icon_tap_action:"tile.icon_tap_action",icon_hold_action:"tile.icon_hold_action",icon_double_tap_action:"tile.icon_double_tap_action"},I3=H=>H?.includes("entities")??!1,G3=(H,C,V)=>{if(!C)return"";if(I3(V))return h(H,`editor.entities.${C}`);let L=g7[C];return L?H.localize(`ui.panel.lovelace.editor.card.${L}`):h(H,`editor.${C}`)},y7=new Set(["goal","next","log","plan","problems"]),U3=(H,C,V)=>I3(V)&&y7.has(C)?h(H,`editor.entities.${C}_helper`):C==="goal_entity"?h(H,"editor.goal_entity_helper"):void 0;var z3,Q3,K3,t1,X2,J2,o1=class extends(K3=R,Q3=[M1({attribute:!1})],z3=[B1()],K3){constructor(){super(...arguments);U(this,X2,O(t1,8,this)),O(t1,11,this);U(this,J2,O(t1,12,this)),O(t1,15,this);D(this,"_schema");D(this,"_label",({name:V},L,M)=>G3(this.hass,V,M?.path));D(this,"_helper",({name:V},L)=>U3(this.hass,V,L?.path))}setConfig(V){L2(V),this._config=V}render(){return!this.hass||!this._config?d:a`
      <ha-form
        .hass=${this.hass}
        .data=${Y2(this.hass,this._config)}
        .schema=${this._getSchema(this.hass,this._config)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_getSchema(V,L){let{source:M,layout:e,displayed_elements:r}=Y2(V,L),t=JSON.stringify([V.language,M,e,r]);return this._schema?.key!==t&&(this._schema={key:t,value:W3(V,L)}),this._schema.value}_valueChanged(V){V.stopPropagation(),!(!this.hass||!this._config)&&j(this,"config-changed",{config:$3(this.hass,this._config,V.detail.value)})}};t1=W1(K3),X2=new WeakMap,J2=new WeakMap,G(t1,4,"hass",Q3,o1,X2),G(t1,4,"_config",z3,o1,J2),h1(t1,o1),D(o1,"styles",Z`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `);customElements.get(T1)||customElements.define(T1,o1);var x2=p1;window.customCards=window.customCards??[];window.customCards.some(H=>H.type===x2)||window.customCards.push({type:x2,get name(){return h(void 0,"card.name")},get description(){return h(void 0,"card.description")},preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/blob/main/docs/card.md",getEntitySuggestion:(H,C)=>{let V=F1(H,C);return V?n1.map(L=>({label:h(H,`editor.layout.${L}`),config:{type:`custom:${x2}`,layout:L,device:V}})):null}});window.loadCardHelpers?.();console.info(`%c ${x2} %c 0.0.8 `,"color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");
