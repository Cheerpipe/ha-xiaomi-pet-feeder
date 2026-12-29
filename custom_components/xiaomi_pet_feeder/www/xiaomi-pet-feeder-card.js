var b7=Object.create;var l5=Object.defineProperty;var k7=Object.getOwnPropertyDescriptor;var s3=(C,H)=>(H=Symbol[C])?H:Symbol.for("Symbol."+C),w1=C=>{throw TypeError(C)};var x3=(C,H,V)=>H in C?l5(C,H,{enumerable:!0,configurable:!0,writable:!0,value:V}):C[H]=V;var p3=(C,H)=>l5(C,"name",{value:H,configurable:!0});var P1=C=>[,,,b7(C?.[s3("metadata")]??null)],v3=["class","method","getter","setter","accessor","field","value","get","set"],K1=C=>C!==void 0&&typeof C!="function"?w1("Function expected"):C,w7=(C,H,V,L,e)=>({kind:v3[C],name:H,metadata:L,addInitializer:M=>V._?w1("Already initialized"):e.push(K1(M||null))}),s1=(C,H)=>x3(H,s3("metadata"),C[3]),x=(C,H,V,L)=>{for(var e=0,M=C[H>>1],r=M&&M.length;e<r;e++)H&1?M[e].call(V):L=M[e].call(V,L);return L},g=(C,H,V,L,e,M)=>{var r,t,o,a,n,A=H&7,s=!!(H&8),l=!!(H&16),f=A>3?C.length+1:A?s?1:2:0,k1=v3[A+5],j1=A>3&&(C[f-1]=[]),p5=C[f]||(C[f]=[]),k=A&&(!l&&!s&&(e=e.prototype),A<5&&(A>3||!l)&&k7(A<4?e:{get[V](){return m3(this,M)},set[V](_){return l3(this,M,_)}},V));A?l&&A<4&&p3(M,(A>2?"set ":A>1?"get ":"")+V):p3(e,V);for(var K=L.length-1;K>=0;K--)a=w7(A,V,o={},C[3],p5),A&&(a.static=s,a.private=l,n=a.access={has:l?_=>P7(e,_):_=>V in _},A^3&&(n.get=l?_=>(A^1?m3:T7)(_,e,A^4?M:k.get):_=>_[V]),A>2&&(n.set=l?(_,m5)=>l3(_,e,m5,A^4?M:k.set):(_,m5)=>_[V]=m5)),t=(0,L[K])(A?A<4?l?M:k[k1]:A>4?void 0:{get:k.get,set:k.set}:e,a),o._=1,A^4||t===void 0?K1(t)&&(A>4?j1.unshift(t):A?l?M=t:k[k1]=t:e=t):typeof t!="object"||t===null?w1("Object expected"):(K1(r=t.get)&&(k.get=r),K1(r=t.set)&&(k.set=r),K1(r=t.init)&&j1.unshift(r));return A||s1(C,e),k&&l5(e,V,k),l?A^4?M:k:e},w=(C,H,V)=>x3(C,typeof H!="symbol"?H+"":H,V),s5=(C,H,V)=>H.has(C)||w1("Cannot "+V),P7=(C,H)=>Object(H)!==H?w1('Cannot use the "in" operator on this value'):C.has(H),m3=(C,H,V)=>(s5(C,H,"read from private field"),V?V.call(C):H.get(C)),O=(C,H,V)=>H.has(C)?w1("Cannot add the same private member more than once"):H instanceof WeakSet?H.add(C):H.set(C,V),l3=(C,H,V,L)=>(s5(C,H,"write to private field"),L?L.call(C,V):H.set(C,V),V),T7=(C,H,V)=>(s5(C,H,"access private method"),V);var d2=globalThis,n2=d2.ShadowRoot&&(d2.ShadyCSS===void 0||d2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,x5=Symbol(),Z3=new WeakMap,q1=class{constructor(H,V,L){if(this._$cssResult$=!0,L!==x5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=V}get styleSheet(){let H=this.o,V=this.t;if(n2&&H===void 0){let L=V!==void 0&&V.length===1;L&&(H=Z3.get(V)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),L&&Z3.set(V,H))}return H}toString(){return this.cssText}},u3=C=>new q1(typeof C=="string"?C:C+"",void 0,x5),Z=(C,...H)=>{let V=C.length===1?C[0]:H.reduce((L,e,M)=>L+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(e)+C[M+1],C[0]);return new q1(V,C,x5)},c3=(C,H)=>{if(n2)C.adoptedStyleSheets=H.map(V=>V instanceof CSSStyleSheet?V:V.styleSheet);else for(let V of H){let L=document.createElement("style"),e=d2.litNonce;e!==void 0&&L.setAttribute("nonce",e),L.textContent=V.cssText,C.appendChild(L)}},v5=n2?C=>C:C=>C instanceof CSSStyleSheet?(H=>{let V="";for(let L of H.cssRules)V+=L.cssText;return u3(V)})(C):C;var{is:B7,defineProperty:F7,getOwnPropertyDescriptor:_7,getOwnPropertyNames:R7,getOwnPropertySymbols:E7,getPrototypeOf:D7}=Object,p2=globalThis,S3=p2.trustedTypes,N7=S3?S3.emptyScript:"",$7=p2.reactiveElementPolyfillSupport,Y1=(C,H)=>C,J1={toAttribute(C,H){switch(H){case Boolean:C=C?N7:null;break;case Object:case Array:C=C==null?C:JSON.stringify(C)}return C},fromAttribute(C,H){let V=C;switch(H){case Boolean:V=C!==null;break;case Number:V=C===null?null:Number(C);break;case Object:case Array:try{V=JSON.parse(C)}catch{V=null}}return V}},m2=(C,H)=>!B7(C,H),h3={attribute:!0,type:String,converter:J1,reflect:!1,useDefault:!1,hasChanged:m2};Symbol.metadata??=Symbol("metadata"),p2.litPropertyMetadata??=new WeakMap;var H1=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,V=h3){if(V.state&&(V.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((V=Object.create(V)).wrapped=!0),this.elementProperties.set(H,V),!V.noAccessor){let L=Symbol(),e=this.getPropertyDescriptor(H,L,V);e!==void 0&&F7(this.prototype,H,e)}}static getPropertyDescriptor(H,V,L){let{get:e,set:M}=_7(this.prototype,H)??{get(){return this[V]},set(r){this[V]=r}};return{get:e,set(r){let t=e?.call(this);M?.call(this,r),this.requestUpdate(H,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??h3}static _$Ei(){if(this.hasOwnProperty(Y1("elementProperties")))return;let H=D7(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(Y1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Y1("properties"))){let V=this.properties,L=[...R7(V),...E7(V)];for(let e of L)this.createProperty(e,V[e])}let H=this[Symbol.metadata];if(H!==null){let V=litPropertyMetadata.get(H);if(V!==void 0)for(let[L,e]of V)this.elementProperties.set(L,e)}this._$Eh=new Map;for(let[V,L]of this.elementProperties){let e=this._$Eu(V,L);e!==void 0&&this._$Eh.set(e,V)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let V=[];if(Array.isArray(H)){let L=new Set(H.flat(1/0).reverse());for(let e of L)V.unshift(v5(e))}else H!==void 0&&V.push(v5(H));return V}static _$Eu(H,V){let L=V.attribute;return L===!1?void 0:typeof L=="string"?L:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,V=this.constructor.elementProperties;for(let L of V.keys())this.hasOwnProperty(L)&&(H.set(L,this[L]),delete this[L]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return c3(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,V,L){this._$AK(H,L)}_$ET(H,V){let L=this.constructor.elementProperties.get(H),e=this.constructor._$Eu(H,L);if(e!==void 0&&L.reflect===!0){let M=(L.converter?.toAttribute!==void 0?L.converter:J1).toAttribute(V,L.type);this._$Em=H,M==null?this.removeAttribute(e):this.setAttribute(e,M),this._$Em=null}}_$AK(H,V){let L=this.constructor,e=L._$Eh.get(H);if(e!==void 0&&this._$Em!==e){let M=L.getPropertyOptions(e),r=typeof M.converter=="function"?{fromAttribute:M.converter}:M.converter?.fromAttribute!==void 0?M.converter:J1;this._$Em=e;let t=r.fromAttribute(V,M.type);this[e]=t??this._$Ej?.get(e)??t,this._$Em=null}}requestUpdate(H,V,L,e=!1,M){if(H!==void 0){let r=this.constructor;if(e===!1&&(M=this[H]),L??=r.getPropertyOptions(H),!((L.hasChanged??m2)(M,V)||L.useDefault&&L.reflect&&M===this._$Ej?.get(H)&&!this.hasAttribute(r._$Eu(H,L))))return;this.C(H,V,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,V,{useDefault:L,reflect:e,wrapped:M},r){L&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,r??V??this[H]),M!==!0||r!==void 0)||(this._$AL.has(H)||(this.hasUpdated||L||(V=void 0),this._$AL.set(H,V)),e===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(V){Promise.reject(V)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,M]of this._$Ep)this[e]=M;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[e,M]of L){let{wrapped:r}=M,t=this[e];r!==!0||this._$AL.has(e)||t===void 0||this.C(e,void 0,M,t)}}let H=!1,V=this._$AL;try{H=this.shouldUpdate(V),H?(this.willUpdate(V),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(V)):this._$EM()}catch(L){throw H=!1,this._$EM(),L}H&&this._$AE(V)}willUpdate(H){}_$AE(H){this._$EO?.forEach(V=>V.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(V=>this._$ET(V,this[V])),this._$EM()}updated(H){}firstUpdated(H){}};H1.elementStyles=[],H1.shadowRootOptions={mode:"open"},H1[Y1("elementProperties")]=new Map,H1[Y1("finalized")]=new Map,$7?.({ReactiveElement:H1}),(p2.reactiveElementVersions??=[]).push("2.1.2");var g5=globalThis,f3=C=>C,l2=g5.trustedTypes,g3=l2?l2.createPolicy("lit-html",{createHTML:C=>C}):void 0,P3="$lit$",M1=`lit$${Math.random().toFixed(9).slice(2)}$`,T3="?"+M1,I7=`<${T3}>`,Z1=document,C2=()=>Z1.createComment(""),H2=C=>C===null||typeof C!="object"&&typeof C!="function",O5=Array.isArray,W7=C=>O5(C)||typeof C?.[Symbol.iterator]=="function",Z5=`[ 	
\f\r]`,X1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O3=/-->/g,y3=/>/g,x1=RegExp(`>|${Z5}(?:([^\\s"'>=/]+)(${Z5}*=${Z5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),b3=/'/g,k3=/"/g,B3=/^(?:script|style|textarea|title)$/i,y5=C=>(H,...V)=>({_$litType$:C,strings:H,values:V}),i=y5(1),z9=y5(2),Q9=y5(3),B=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),w3=new WeakMap,v1=Z1.createTreeWalker(Z1,129);function F3(C,H){if(!O5(C)||!C.hasOwnProperty("raw"))throw Error("invalid template strings array");return g3!==void 0?g3.createHTML(H):H}var G7=(C,H)=>{let V=C.length-1,L=[],e,M=H===2?"<svg>":H===3?"<math>":"",r=X1;for(let t=0;t<V;t++){let o=C[t],a,n,A=-1,s=0;for(;s<o.length&&(r.lastIndex=s,n=r.exec(o),n!==null);)s=r.lastIndex,r===X1?n[1]==="!--"?r=O3:n[1]!==void 0?r=y3:n[2]!==void 0?(B3.test(n[2])&&(e=RegExp("</"+n[2],"g")),r=x1):n[3]!==void 0&&(r=x1):r===x1?n[0]===">"?(r=e??X1,A=-1):n[1]===void 0?A=-2:(A=r.lastIndex-n[2].length,a=n[1],r=n[3]===void 0?x1:n[3]==='"'?k3:b3):r===k3||r===b3?r=x1:r===O3||r===y3?r=X1:(r=x1,e=void 0);let l=r===x1&&C[t+1].startsWith("/>")?" ":"";M+=r===X1?o+I7:A>=0?(L.push(a),o.slice(0,A)+P3+o.slice(A)+M1+l):o+M1+(A===-2?t:l)}return[F3(C,M+(C[V]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),L]},V2=class C{constructor({strings:H,_$litType$:V},L){let e;this.parts=[];let M=0,r=0,t=H.length-1,o=this.parts,[a,n]=G7(H,V);if(this.el=C.createElement(a,L),v1.currentNode=this.el.content,V===2||V===3){let A=this.el.content.firstChild;A.replaceWith(...A.childNodes)}for(;(e=v1.nextNode())!==null&&o.length<t;){if(e.nodeType===1){if(e.hasAttributes())for(let A of e.getAttributeNames())if(A.endsWith(P3)){let s=n[r++],l=e.getAttribute(A).split(M1),f=/([.?@])?(.*)/.exec(s);o.push({type:1,index:M,name:f[2],strings:l,ctor:f[1]==="."?c5:f[1]==="?"?S5:f[1]==="@"?h5:B1}),e.removeAttribute(A)}else A.startsWith(M1)&&(o.push({type:6,index:M}),e.removeAttribute(A));if(B3.test(e.tagName)){let A=e.textContent.split(M1),s=A.length-1;if(s>0){e.textContent=l2?l2.emptyScript:"";for(let l=0;l<s;l++)e.append(A[l],C2()),v1.nextNode(),o.push({type:2,index:++M});e.append(A[s],C2())}}}else if(e.nodeType===8)if(e.data===T3)o.push({type:2,index:M});else{let A=-1;for(;(A=e.data.indexOf(M1,A+1))!==-1;)o.push({type:7,index:M}),A+=M1.length-1}M++}}static createElement(H,V){let L=Z1.createElement("template");return L.innerHTML=H,L}};function T1(C,H,V=C,L){if(H===B)return H;let e=L!==void 0?V._$Co?.[L]:V._$Cl,M=H2(H)?void 0:H._$litDirective$;return e?.constructor!==M&&(e?._$AO?.(!1),M===void 0?e=void 0:(e=new M(C),e._$AT(C,V,L)),L!==void 0?(V._$Co??=[])[L]=e:V._$Cl=e),e!==void 0&&(H=T1(C,e._$AS(C,H.values),e,L)),H}var u5=class{constructor(H,V){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=V}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:V},parts:L}=this._$AD,e=(H?.creationScope??Z1).importNode(V,!0);v1.currentNode=e;let M=v1.nextNode(),r=0,t=0,o=L[0];for(;o!==void 0;){if(r===o.index){let a;o.type===2?a=new L2(M,M.nextSibling,this,H):o.type===1?a=new o.ctor(M,o.name,o.strings,this,H):o.type===6&&(a=new f5(M,this,H)),this._$AV.push(a),o=L[++t]}r!==o?.index&&(M=v1.nextNode(),r++)}return v1.currentNode=Z1,e}p(H){let V=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(H,L,V),V+=L.strings.length-2):L._$AI(H[V])),V++}},L2=class C{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,V,L,e){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=H,this._$AB=V,this._$AM=L,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,V=this._$AM;return V!==void 0&&H?.nodeType===11&&(H=V.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,V=this){H=T1(this,H,V),H2(H)?H===d||H==null||H===""?(this._$AH!==d&&this._$AR(),this._$AH=d):H!==this._$AH&&H!==B&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):W7(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==d&&H2(this._$AH)?this._$AA.nextSibling.data=H:this.T(Z1.createTextNode(H)),this._$AH=H}$(H){let{values:V,_$litType$:L}=H,e=typeof L=="number"?this._$AC(H):(L.el===void 0&&(L.el=V2.createElement(F3(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===e)this._$AH.p(V);else{let M=new u5(e,this),r=M.u(this.options);M.p(V),this.T(r),this._$AH=M}}_$AC(H){let V=w3.get(H.strings);return V===void 0&&w3.set(H.strings,V=new V2(H)),V}k(H){O5(this._$AH)||(this._$AH=[],this._$AR());let V=this._$AH,L,e=0;for(let M of H)e===V.length?V.push(L=new C(this.O(C2()),this.O(C2()),this,this.options)):L=V[e],L._$AI(M),e++;e<V.length&&(this._$AR(L&&L._$AB.nextSibling,e),V.length=e)}_$AR(H=this._$AA.nextSibling,V){for(this._$AP?.(!1,!0,V);H!==this._$AB;){let L=f3(H).nextSibling;f3(H).remove(),H=L}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},B1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,V,L,e,M){this.type=1,this._$AH=d,this._$AN=void 0,this.element=H,this.name=V,this._$AM=e,this.options=M,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=d}_$AI(H,V=this,L,e){let M=this.strings,r=!1;if(M===void 0)H=T1(this,H,V,0),r=!H2(H)||H!==this._$AH&&H!==B,r&&(this._$AH=H);else{let t=H,o,a;for(H=M[0],o=0;o<M.length-1;o++)a=T1(this,t[L+o],V,o),a===B&&(a=this._$AH[o]),r||=!H2(a)||a!==this._$AH[o],a===d?H=d:H!==d&&(H+=(a??"")+M[o+1]),this._$AH[o]=a}r&&!e&&this.j(H)}j(H){H===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},c5=class extends B1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===d?void 0:H}},S5=class extends B1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==d)}},h5=class extends B1{constructor(H,V,L,e,M){super(H,V,L,e,M),this.type=5}_$AI(H,V=this){if((H=T1(this,H,V,0)??d)===B)return;let L=this._$AH,e=H===d&&L!==d||H.capture!==L.capture||H.once!==L.once||H.passive!==L.passive,M=H!==d&&(L===d||e);e&&this.element.removeEventListener(this.name,this,L),M&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},f5=class{constructor(H,V,L){this.element=H,this.type=6,this._$AN=void 0,this._$AM=V,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(H){T1(this,H)}};var U7=g5.litHtmlPolyfillSupport;U7?.(V2,L2),(g5.litHtmlVersions??=[]).push("3.3.3");var _3=(C,H,V)=>{let L=V?.renderBefore??H,e=L._$litPart$;if(e===void 0){let M=V?.renderBefore??null;L._$litPart$=e=new L2(H.insertBefore(C2(),M),M,void 0,V??{})}return e._$AI(C),e};var b5=globalThis,N=class extends H1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let V=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=_3(V,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};N._$litElement$=!0,N.finalized=!0,b5.litElementHydrateSupport?.({LitElement:N});var z7=b5.litElementPolyfillSupport;z7?.({LitElement:N});(b5.litElementVersions??=[]).push("4.2.2");var Q7={attribute:!0,type:String,converter:J1,reflect:!1,hasChanged:m2},j7=(C=Q7,H,V)=>{let{kind:L,metadata:e}=V,M=globalThis.litPropertyMetadata.get(e);if(M===void 0&&globalThis.litPropertyMetadata.set(e,M=new Map),L==="setter"&&((C=Object.create(C)).wrapped=!0),M.set(V.name,C),L==="accessor"){let{name:r}=V;return{set(t){let o=H.get.call(this);H.set.call(this,t),this.requestUpdate(r,o,C,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,C,t),t}}}if(L==="setter"){let{name:r}=V;return function(t){let o=this[r];H.call(this,t),this.requestUpdate(r,o,C,!0,t)}}throw Error("Unsupported decorator location: "+L)};function q(C){return(H,V)=>typeof V=="object"?j7(C,H,V):((L,e,M)=>{let r=e.hasOwnProperty(M);return e.constructor.createProperty(M,L),r?Object.getOwnPropertyDescriptor(e,M):void 0})(C,H,V)}function $(C){return q({...C,state:!0,attribute:!1})}var x2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},F1=C=>(...H)=>({_$litDirective$:C,values:H}),r1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,V,L){this._$Ct=H,this._$AM=V,this._$Ci=L}_$AS(H,V){return this.update(H,V)}update(H,V){return this.render(...V)}};var U=F1(class extends r1{constructor(C){if(super(C),C.type!==x2.ATTRIBUTE||C.name!=="class"||C.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(C){return" "+Object.keys(C).filter(H=>C[H]).join(" ")+" "}update(C,[H]){if(this.st===void 0){this.st=new Set,C.strings!==void 0&&(this.nt=new Set(C.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in H)H[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(H)}let V=C.element.classList;for(let L of this.st)L in H||(V.remove(L),this.st.delete(L));for(let L in H){let e=!!H[L];e===this.st.has(L)||this.nt?.has(L)||(e?(V.add(L),this.st.add(L)):(V.remove(L),this.st.delete(L)))}return B}});var R3="important",K7=" !"+R3,u1=F1(class extends r1{constructor(C){if(super(C),C.type!==x2.ATTRIBUTE||C.name!=="style"||C.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(C){return Object.keys(C).reduce((H,V)=>{let L=C[V];return L==null?H:H+`${V=V.includes("-")?V:V.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${L};`},"")}update(C,[H]){let{style:V}=C.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(H)),this.render(H);for(let L of this.ft)H[L]==null&&(this.ft.delete(L),L.includes("-")?V.removeProperty(L):V[L]=null);for(let L in H){let e=H[L];if(e!=null){this.ft.add(L);let M=typeof e=="string"&&e.endsWith(K7);L.includes("-")||M?V.setProperty(L,M?e.slice(0,-11):e,M?R3:""):V[L]=e}}return B}});var Y="xiaomi_pet_feeder",R1="xiaomi-pet-feeder-card",e2=`${R1}-editor`,_1=["tile","overview","dial","graph","day"],k5=["status","bowl","eaten","goal","progress","next","log","plan","portions","feed"],q7=["icon","name","state","bowl","eaten","goal","progress","next","graph","plan","meals","portions","feed"],Z2=["buttons","select","slider"],u2=["goal","progress"],c1=["card","plain"],w5={tile:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!1,progress:!1,next:!1,portions:!0,feed:!0},overview:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!0,progress:!0,next:!0,plan:!1,meals:!1,portions:!0,feed:!0},dial:{name:!0,state:!0,bowl:!0,eaten:!0,goal:!0,progress:!0,next:!0,plan:!1,meals:!1,portions:!0,feed:!0},graph:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!1,progress:!1,next:!0,graph:!0,plan:!1,meals:!1,portions:!0,feed:!0},day:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!0,progress:!0,next:!0,plan:!0,meals:!0,portions:!0,feed:!0}},R=C=>C.layout??"tile",c2=C=>q7.filter(H=>H in w5[C]),P5=(C,H)=>w5[C][H]??!1,P=(C,H)=>H in w5[R(C)]&&(C[`show_${H}`]??P5(R(C),H)),J=C=>C.portions_control??(R(C)==="overview"?"select":"buttons"),v2=(C,H)=>C===void 0||H.includes(C),S2=C=>{if(!v2(C.layout,_1))throw new Error(`"layout" must be one of: ${_1.join(", ")}`);if(!v2(C.portions_control,Z2))throw new Error(`"portions_control" must be one of: ${Z2.join(", ")}`);if(!v2(C.appearance,c1))throw new Error(`"appearance" must be one of: ${c1.join(", ")}`);if(!v2(C.dial_value,u2))throw new Error(`"dial_value" must be one of: ${u2.join(", ")}`);if(C.device!==void 0&&typeof C.device!="string")throw new Error('"device" must be the ID of a device');let{entities:H}=C;if(H!==void 0&&(typeof H!="object"||H===null||Array.isArray(H)))throw new Error(`"entities" must have one entity for each of: ${k5.join(", ")}`);if(H?.problems!==void 0&&!Array.isArray(H.problems))throw new Error('"entities.problems" must be a list of binary sensors')};var T5={status:"sensor.status",bowl:"sensor.bowl_food",eaten:"sensor.eaten_today",goal:"sensor.food_goal",progress:"sensor.schedule_progress",next:"calendar.feeding",log:"sensor.feeding_log",plan:"sensor.feedings_left",portions:"number.portions",feed:"button.dispense"},B5=C=>C.substring(0,C.indexOf(".")),F5=(C,H,V)=>{let L=new Map;for(let M of Object.values(C.entities))if(M?.device_id===H&&M.platform===Y){let r=B5(M.entity_id);L.set(`${r}.${M.translation_key}`,M.entity_id)}let e={};for(let M of Object.keys(V)){let r=L.get(V[M]);r&&(e[M]=r)}return e},Y7=(C,H)=>F5(C,H,T5),t1=C=>Object.values(C.entities).find(H=>H?.platform===Y&&H.device_id&&C.devices[H.device_id])?.device_id??void 0,V1=(C,H)=>{let V=H?C.entities[H]:void 0;return V?.platform===Y?V.device_id??void 0:void 0},I=(C,H)=>{if(!H.device)return H.entities??{};let V=Y7(C,H.device);return H.goal_entity&&(V.goal=H.goal_entity),V},o1=C=>[...k5.flatMap(H=>C[H]??[]),...C.problems??[]],h2=C=>C.status??C.bowl??C.eaten??C.feed??o1(C)[0],y=C=>C!==void 0&&C.state!=="unavailable"&&C.state!=="unknown";var J7=new Set("primary accent red pink purple deep-purple indigo blue light-blue cyan teal green light-green lime yellow amber orange deep-orange brown light-grey grey dark-grey blue-grey black white primary-text secondary-text disabled".split(" ")),f2=C=>J7.has(C)?`var(--${C}-color)`:C,D3=C=>{if(C.time_format==="language"||C.time_format==="system"){let H=C.time_format==="language"?C.language:void 0;return new Date(2023,0,1,22).toLocaleString(H).includes("10")}return C.time_format==="12"},X7=C=>C.locale.time_zone==="local"&&Intl.DateTimeFormat().resolvedOptions().timeZone||C.config.time_zone,S1=(C,H,V=X7(C))=>new Intl.DateTimeFormat(C.locale.language,{hour:"numeric",minute:"2-digit",hourCycle:D3(C.locale)?"h12":"h23",timeZone:V}).format(H),_5=(C,H)=>{let V=new Date(Date.UTC(2024,0,1,H));return D3(C.locale)?new Intl.DateTimeFormat(C.locale.language,{hour:"numeric",hourCycle:"h12",timeZone:"UTC"}).format(V):S1(C,V,"UTC")},h1=(C,H)=>{let V=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23",timeZone:H}).formatToParts(C),L=e=>Number(V.find(M=>M.type===e)?.value??0);return{year:L("year"),month:L("month"),day:L("day"),hour:L("hour"),minute:L("minute"),second:L("second")}},E3=({year:C,month:H,day:V,hour:L,minute:e,second:M})=>Date.UTC(C,H-1,V,L,e,M),R5=(C,H)=>{let V=E3(C),L=V;for(let e=0;e<2;e++)L+=V-E3(h1(new Date(L),H));return new Date(L)},g2=(C,H)=>R5({...h1(C,H),hour:0,minute:0,second:0},H),C4=["cs","de","fi","fr","sk","sv"],O2=(C,H)=>`${Math.round(H)}${C4.includes(C.locale.language.split("-")[0])?" ":""}%`;var $3=10,N3={food_stuck:"error",bowl_error:"error",food_low:"warning",low_intake:"warning",refill_due:"warning"},H4="dispensing",p=(C,H)=>H?C.states[H]:void 0,V4=(C,H)=>p(C,H.status)?.state===H4,L4=(C,H)=>{let V=p(C,H.status);if(V&&N3[V.state])return{severity:N3[V.state],stateObj:V,text:C.formatEntityState(V)};for(let L of H.problems??[]){let e=p(C,L);if(e?.state==="on")return{severity:"warning",stateObj:e,text:C.formatEntityName(e,{type:"entity"})||C.formatEntityName(e)}}},e4=/^(\d+)-(\d+)-(\d+)[ T](\d+):(\d+)/,M4=(C,H)=>{if(!H||H.state==="unavailable")return;if(!H.entity_id.startsWith("calendar.")){let o=new Date(H.state);return isNaN(o.getTime())?void 0:o}let V=e4.exec(String(H.attributes.start_time??""));if(!V)return;let[L,e,M,r,t]=V.slice(1).map(Number);return R5({year:L,month:e,day:M,hour:r,minute:t,second:0},C.config.time_zone)},E5=(C,H)=>{let V=M4(C,H);return V&&S1(C,V)},I3=C=>{if(!C)return;let{min:H,max:V,step:L}=C.attributes,e=Number(C.state);return{stateObj:C,value:y(C)&&!isNaN(e)?e:H??1,min:H??1,max:V??15,step:L||1}},M2=C=>{let H=y(C)?Number(C.state):NaN;return H>0?H:void 0},y2=(C,H)=>{let V=M2(H),L=y(C)?Number(C.state):NaN;return V&&!isNaN(L)?L/V*100:void 0},r4=5,W3=({value:C,min:H,max:V,step:L})=>{let e=[];for(let M=H;M<=V&&e.length<r4;M+=L)e.push(M);return e.includes(C)||(e[e.length-1]=C),e},G3=C=>{let H=C.split(".")[0];return{domain:H,service:["button","input_button"].includes(H)?"press":"turn_on"}},b2=(C,H,V=I(C,H),L=h2(V))=>{let e=p(C,L);if(!e)return;let M=L4(C,V),r=!M&&V4(C,V),t=e.state==="unavailable";return{entities:V,main:e,name:C.formatEntityName(e,H.name??{type:"device"})||C.formatEntityName(e),alert:M,dispensing:r,unavailable:t,notice:M?.text??(r||t?C.formatEntityState(e):void 0),next:E5(C,p(C,V.next))}};var U3=()=>new Array(24).fill(0),t4=(C,H)=>{let V=C?.attributes.records;if(!Array.isArray(V))return;let L=U3();for(let{time:e,type:M,grams:r}of V){if(M!=="meal"||!e||!r)continue;let t=new Date(e);isNaN(t.getTime())||(L[h1(t,H).hour]+=r)}return L},o4=(C,H)=>{let V=U3(),L;for(let{s:e,lu:M}of C){let r=e===""?NaN:Number(e);if(!isNaN(r)){if(L!==void 0){let t=r>=L?r-L:r;V[h1(new Date(M*1e3),H).hour]+=t}L=r}}return V},i4=async(C,H,V=new Date)=>{let L=C.config.time_zone,e=await C.callWS({type:"history/history_during_period",start_time:g2(V,L).toISOString(),entity_ids:[H],minimal_response:!0,no_attributes:!0,significant_changes_only:!1});return o4(e[H]??[],L)},k2=class{hours;_source;_changed;constructor(H){this._changed=H}update(H,{log:V,eaten:L}){let e=p(H,V),M=Array.isArray(e?.attributes.records)?e:p(H,L);if(M===this._source)return;this._source=M;let r=t4(M,H.config.time_zone);if(r||!M){this.hours=r;return}i4(H,M.entity_id).then(t=>{this._source===M&&(this.hours=t,this._changed())},()=>{})}};var i1=(C,H,V)=>{C.dispatchEvent(new CustomEvent(H,{bubbles:!0,composed:!0,detail:V}))};var a4=2e3,w2=class{_chosen;_saving=Promise.resolve();_host;_changed;constructor(H,V){this._host=H,this._changed=V}read(H){let V=I3(H);return V&&{...V,value:this._chosen??V.value}}settle(H){Number(H?.state)===this._chosen&&(this._chosen=void 0)}choose(H){let V=this._host.hass,{portions:L}=I(V,this._host._config);if(!L)return;this._chosen=H,this._changed();let e=V.callService(B5(L),"set_value",{value:H},{entity_id:L});this._saving=e,e.then(()=>window.setTimeout(()=>this._forget(e),a4),()=>this._forget(e))}step({value:H,min:V,max:L,step:e},M){i1(this._host,"haptic","light"),this.choose(Math.min(L,Math.max(V,H+M*e)))}feed(H){let V=this._host.hass,{feed:L}=I(V,this._host._config);if(!L||!H||H.busy)return;let{domain:e,service:M}=G3(L);i1(this._host,"haptic","light"),H.run(this._saving.then(()=>V.callService(e,M,{},{entity_id:L})))}_forget(H){this._saving===H&&(this._chosen=void 0,this._saving=Promise.resolve(),this._changed())}};var z3={"card.name":"Futterautomat","card.description":"Futter im Napf, heute gefressenes Futter und eine Taste, um dein Haustier zu f\xFCttern.","card.in_bowl":"{value} im Napf","card.eaten_today":"{value} heute gefressen","card.progress":"{value} des Plans","card.of_goal":"{value} von {goal}","card.percent_of_goal":"{value} von {goal}","card.goal_percent":"{value} des Ziels","card.no_records":"Heute keine Eintr\xE4ge","card.next_feeding":"N\xE4chste F\xFCtterung {time}","card.feed":"F\xFCttern","card.portions":"Portionen","card.portion":"Portion","card.portions_unit":"Portionen","card.grams":"\u2248 {grams} g","card.no_feeder":"W\xE4hle einen Futterautomaten oder seine Entit\xE4ten","card.device_not_found":"Dieser Futterautomat existiert nicht mehr","label.bowl":"Im Napf","label.eaten":"Heute gefressen","label.progress":"Zeitplan","label.eaten_of":"Gefressen / {goal}","label.goal":"Tagesziel","label.next":"N\xE4chste F\xFCtterung","label.state":"Status","day.pending":"Geplant","day.dispensed":"Ausgegeben","day.skipped":"Heute ausgelassen","day.failed":"Fehlgeschlagen","day.food_stuck":"Futterstau","day.out_of_food":"Kein Futter","day.bowl_full":"Napf voll","day.interrupted_by_update":"Durch ein Update unterbrochen","day.app":"Aus der Ferne ausgegeben","day.button":"Von Hand ausgegeben","day.meal":"Gefressen","editor.source":"Datenquelle","editor.source.device":"Futterautomat","editor.source.entities":"Entit\xE4ten","editor.device":"Futterautomat","editor.entities":"Entit\xE4ten","editor.entities.status":"Status","editor.entities.bowl":"Futter im Napf","editor.entities.eaten":"Heute gefressenes Futter","editor.entities.goal":"Futterziel heute","editor.entities.goal_helper":"Ein eigener Sensor oder eine eigene Zahl, in Gramm","editor.entities.progress":"Fortschritt des Zeitplans","editor.entities.next":"N\xE4chste F\xFCtterung","editor.entities.next_helper":"Ein Kalender oder ein Zeitstempel-Sensor","editor.entities.log":"Futterprotokoll","editor.entities.log_helper":"Optional, f\xFCr das Diagramm. Ohne es nutzt das Diagramm den Verlauf des heute gefressenen Futters","editor.entities.plan":"Geplante F\xFCtterungen","editor.entities.plan_helper":"Optional, f\xFCr die F\xFCtterungen des Tages: der Sensor der heute verbleibenden F\xFCtterungen","editor.entities.portions":"Auszugebende Portionen","editor.entities.feed":"Taste zum F\xFCttern","editor.entities.problems":"Warnungen","editor.entities.problems_helper":"Werden angezeigt, solange sie aktiv sind","editor.layout":"Layout","editor.layout.tile":"Kachel","editor.layout.overview":"\xDCbersicht","editor.layout.dial":"Rund","editor.layout.graph":"Diagramm","editor.layout.day":"Tagesplan","editor.displayed_elements":"Angezeigte Elemente","editor.element.icon":"Symbol","editor.element.name":"Name","editor.element.state":"Status und Warnungen","editor.element.bowl":"Futter im Napf","editor.element.eaten":"Heute gefressenes Futter","editor.element.goal":"Futterziel","editor.element.progress":"Fortschritt des Zeitplans","editor.element.next":"N\xE4chste F\xFCtterung","editor.element.graph":"Diagramm des Tages","editor.element.plan":"F\xFCtterungen des Tages","editor.element.meals":"Was dein Haustier gefressen hat","editor.element.portions":"Portionen","editor.element.feed":"Taste zum F\xFCttern","editor.goal_entity":"Anderes Futterziel","editor.goal_entity_helper":"Standardm\xE4\xDFig das f\xFCr heute geplante Futter","editor.dial_value":"Der Bogen misst","editor.dial_value.goal":"Futterziel","editor.dial_value.progress":"Zeitplan","editor.style":"Stil","editor.appearance":"Rahmen","editor.appearance.card":"Karte","editor.appearance.plain":"Ohne Rahmen, wie More-Info","editor.controls":"Bedienelemente","editor.portions_control":"Steuerung der Portionen","editor.portions_control.buttons":"Tasten","editor.portions_control.select":"Segmente","editor.portions_control.slider":"Schieberegler","editor.action_name":"Text der Taste","stats.card_name":"Futterautomat-Statistik","stats.card_description":"Was dein Haustier jeden Tag gefressen hat, mit Durchschnitt, Ziel und Status des Futterautomaten.","stats.so_far":"{day}, bisher","stats.so_far_short":"bisher","stats.no_data":"Keine Daten","stats.days":"{days} Tage","stats.chart":"Futter pro Tag","stats.average":"Durchschnitt","stats.average_of":"\xD8 {days} Tage","stats.highest":"Maximum","stats.lowest":"Minimum","stats.last_meal":"Letzte Mahlzeit","stats.dispensed":"Heute ausgegeben","stats.desiccant":"Trockenmittel","editor.days":"Angezeigte Tage","editor.element.total":"Futter des gew\xE4hlten Tages","editor.days_control":"Tage in der Karte \xE4ndern","editor.days_control_helper":"Ohne diese Option zeigt die Karte immer die hier gew\xE4hlten Tage","editor.element.chart":"Diagramm pro Tag","editor.element.average":"Durchschnitt","editor.element.highest":"Tag mit dem meisten Futter","editor.element.lowest":"Tag mit dem wenigsten Futter","editor.element.last_meal":"Zuletzt gefressen","editor.element.dispensed":"Heute ausgegebenes Futter","editor.element.desiccant":"Trockenmittel","editor.entities.eaten_helper":"Ein Sensor mit Statistiken, um die Tage vor heute zu haben","editor.entities.log_stats_helper":"Optional, f\xFCr die letzte Mahlzeit","editor.entities.dispensed":"Heute ausgegebenes Futter","editor.entities.desiccant":"Trockenmittel"};var D5={"card.name":"Pet feeder","card.description":"Food in the bowl, food eaten today and a button to feed your pet.","card.in_bowl":"{value} in the bowl","card.eaten_today":"{value} eaten today","card.progress":"{value} of the schedule","card.of_goal":"{value} of {goal}","card.percent_of_goal":"{value} of {goal}","card.goal_percent":"{value} of the goal","card.no_records":"No records today","card.next_feeding":"Next feeding {time}","card.feed":"Feed","card.portions":"Portions","card.portion":"portion","card.portions_unit":"portions","card.grams":"\u2248 {grams} g","card.no_feeder":"Choose a feeder or its entities","card.device_not_found":"This feeder no longer exists","label.bowl":"In the bowl","label.eaten":"Eaten today","label.progress":"Schedule","label.eaten_of":"Eaten of {goal}","label.goal":"Today's goal","label.next":"Next feeding","label.state":"Status","day.pending":"Scheduled","day.dispensed":"Dispensed","day.skipped":"Skipped today","day.failed":"Failed","day.food_stuck":"Food jam","day.out_of_food":"Out of food","day.bowl_full":"Bowl full","day.interrupted_by_update":"Interrupted by an update","day.app":"Dispensed remotely","day.button":"Dispensed by hand","day.meal":"Ate","editor.source":"Data source","editor.source.device":"Feeder","editor.source.entities":"Entities","editor.device":"Feeder","editor.entities":"Entities","editor.entities.status":"Status","editor.entities.bowl":"Food in the bowl","editor.entities.eaten":"Food eaten today","editor.entities.goal":"Food goal today","editor.entities.goal_helper":"A sensor or a number of your own, in grams","editor.entities.progress":"Schedule progress","editor.entities.next":"Next feeding","editor.entities.next_helper":"A calendar or a timestamp sensor","editor.entities.log":"Feeding log","editor.entities.log_helper":"Optional, for the graph. Without it, the graph uses the history of the food eaten today","editor.entities.plan":"Scheduled feedings","editor.entities.plan_helper":"Optional, for the feedings of the day: the sensor of the feedings left today","editor.entities.portions":"Portions to dispense","editor.entities.feed":"Feed button","editor.entities.problems":"Alerts","editor.entities.problems_helper":"Shown while they are on","editor.layout":"Layout","editor.layout.tile":"Tile","editor.layout.overview":"Overview","editor.layout.dial":"Dial","editor.layout.graph":"Graph","editor.layout.day":"Daily plan","editor.displayed_elements":"Displayed elements","editor.element.icon":"Icon","editor.element.name":"Name","editor.element.state":"Status and alerts","editor.element.bowl":"Food in the bowl","editor.element.eaten":"Food eaten today","editor.element.goal":"Food goal","editor.element.progress":"Schedule progress","editor.element.next":"Next feeding","editor.element.graph":"Graph of the day","editor.element.plan":"Feedings of the day","editor.element.meals":"What your pet ate","editor.element.portions":"Portions","editor.element.feed":"Feed button","editor.goal_entity":"Another food goal","editor.goal_entity_helper":"By default, the food scheduled for today","editor.dial_value":"The arc measures","editor.dial_value.goal":"Food goal","editor.dial_value.progress":"Schedule","editor.style":"Style","editor.appearance":"Frame","editor.appearance.card":"Card","editor.appearance.plain":"Frameless, like more-info","editor.controls":"Controls","editor.portions_control":"Portions control","editor.portions_control.buttons":"Buttons","editor.portions_control.select":"Segments","editor.portions_control.slider":"Slider","editor.action_name":"Text of the button","stats.card_name":"Pet feeder statistics","stats.card_description":"What your pet ate each day, with the average, the goal and the state of the feeder.","stats.so_far":"{day}, so far","stats.so_far_short":"so far","stats.no_data":"No data","stats.days":"{days} days","stats.chart":"Food eaten each day","stats.average":"Average","stats.average_of":"{days}-day average","stats.highest":"Highest","stats.lowest":"Lowest","stats.last_meal":"Last meal","stats.dispensed":"Dispensed today","stats.desiccant":"Desiccant","editor.days":"Days to show","editor.element.total":"Food of the chosen day","editor.days_control":"Change the days in the card","editor.days_control_helper":"Without it, the card always shows the days chosen here","editor.element.chart":"Graph of each day","editor.element.average":"Average","editor.element.highest":"Highest day","editor.element.lowest":"Lowest day","editor.element.last_meal":"Last time it ate","editor.element.dispensed":"Food dispensed today","editor.element.desiccant":"Desiccant","editor.entities.eaten_helper":"A sensor with statistics, to have the days before today","editor.entities.log_stats_helper":"Optional, for the last time it ate","editor.entities.dispensed":"Food dispensed today","editor.entities.desiccant":"Desiccant"};var Q3={"card.name":"Comedero de mascotas","card.description":"Comida en el cuenco, comida consumida hoy y un bot\xF3n para alimentar a tu mascota.","card.in_bowl":"{value} en el cuenco","card.eaten_today":"{value} comidos hoy","card.progress":"{value} del programa","card.of_goal":"{value} de {goal}","card.percent_of_goal":"{value} de {goal}","card.goal_percent":"{value} de la meta","card.no_records":"Sin registros hoy","card.next_feeding":"Pr\xF3xima comida {time}","card.feed":"Alimentar","card.portions":"Porciones","card.portion":"porci\xF3n","card.portions_unit":"porciones","card.grams":"\u2248 {grams} g","card.no_feeder":"Elige un comedero o sus entidades","card.device_not_found":"Este comedero ya no existe","label.bowl":"En el cuenco","label.eaten":"Comido hoy","label.progress":"Programa","label.eaten_of":"Comido de {goal}","label.goal":"Meta de hoy","label.next":"Pr\xF3xima comida","label.state":"Estado","day.pending":"Programada","day.dispensed":"Dispensada","day.skipped":"Omitida hoy","day.failed":"Fall\xF3","day.food_stuck":"Atasco de comida","day.out_of_food":"Sin comida","day.bowl_full":"Cuenco lleno","day.interrupted_by_update":"Interrumpida por una actualizaci\xF3n","day.app":"Dispensada a distancia","day.button":"Dispensada a mano","day.meal":"Comi\xF3","editor.source":"Origen de los datos","editor.source.device":"Comedero","editor.source.entities":"Entidades","editor.device":"Comedero","editor.entities":"Entidades","editor.entities.status":"Estado","editor.entities.bowl":"Comida en el cuenco","editor.entities.eaten":"Comida consumida hoy","editor.entities.goal":"Meta de comida de hoy","editor.entities.goal_helper":"Un sensor o un n\xFAmero tuyo, en gramos","editor.entities.progress":"Progreso del programa","editor.entities.next":"Pr\xF3xima comida","editor.entities.next_helper":"Un calendario o un sensor de fecha y hora","editor.entities.log":"Registro de alimentaci\xF3n","editor.entities.log_helper":"Opcional, para el gr\xE1fico. Sin \xE9l, el gr\xE1fico usa el historial de la comida consumida hoy","editor.entities.plan":"Comidas programadas","editor.entities.plan_helper":"Opcional, para las comidas del d\xEDa: el sensor de comidas restantes hoy","editor.entities.portions":"Porciones a dispensar","editor.entities.feed":"Bot\xF3n para alimentar","editor.entities.problems":"Alertas","editor.entities.problems_helper":"Se muestran mientras est\xE1n activas","editor.layout":"Dise\xF1o","editor.layout.tile":"Tile","editor.layout.overview":"Resumen","editor.layout.dial":"Circular","editor.layout.graph":"Gr\xE1fico","editor.layout.day":"Plan del d\xEDa","editor.displayed_elements":"Elementos visibles","editor.element.icon":"Icono","editor.element.name":"Nombre","editor.element.state":"Estado y alertas","editor.element.bowl":"Comida en el cuenco","editor.element.eaten":"Comida consumida hoy","editor.element.goal":"Meta de comida","editor.element.progress":"Progreso del programa","editor.element.next":"Pr\xF3xima comida","editor.element.graph":"Gr\xE1fico del d\xEDa","editor.element.plan":"Comidas del d\xEDa","editor.element.meals":"Lo que comi\xF3","editor.element.portions":"Porciones","editor.element.feed":"Bot\xF3n para alimentar","editor.goal_entity":"Otra meta de comida","editor.goal_entity_helper":"Por defecto, la comida programada para hoy","editor.dial_value":"El arco mide","editor.dial_value.goal":"Meta de comida","editor.dial_value.progress":"Programa","editor.style":"Estilo","editor.appearance":"Marco","editor.appearance.card":"Tarjeta","editor.appearance.plain":"Sin marco, como more-info","editor.controls":"Controles","editor.portions_control":"Control de porciones","editor.portions_control.buttons":"Botones","editor.portions_control.select":"Segmentos","editor.portions_control.slider":"Deslizador","editor.action_name":"Texto del bot\xF3n","stats.card_name":"Estad\xEDsticas del comedero","stats.card_description":"Lo que comi\xF3 tu mascota cada d\xEDa, con el promedio, la meta y el estado del comedero.","stats.so_far":"{day}, hasta ahora","stats.so_far_short":"hasta ahora","stats.no_data":"Sin datos","stats.days":"{days} d\xEDas","stats.chart":"Comida de cada d\xEDa","stats.average":"Promedio","stats.average_of":"Promedio de {days} d\xEDas","stats.highest":"M\xE1ximo","stats.lowest":"M\xEDnimo","stats.last_meal":"\xDAltima comida","stats.dispensed":"Dispensado hoy","stats.desiccant":"Desecante","editor.days":"D\xEDas que muestra","editor.element.total":"Comida del d\xEDa elegido","editor.days_control":"Cambiar los d\xEDas desde la card","editor.days_control_helper":"Si lo desactivas, la card muestra siempre los d\xEDas elegidos aqu\xED","editor.element.chart":"Gr\xE1fico de cada d\xEDa","editor.element.average":"Promedio","editor.element.highest":"D\xEDa con m\xE1s comida","editor.element.lowest":"D\xEDa con menos comida","editor.element.last_meal":"\xDAltima vez que comi\xF3","editor.element.dispensed":"Comida dispensada hoy","editor.element.desiccant":"Desecante","editor.entities.eaten_helper":"Un sensor con estad\xEDsticas, para tener los d\xEDas anteriores a hoy","editor.entities.log_stats_helper":"Opcional, para la \xFAltima vez que comi\xF3","editor.entities.dispensed":"Comida dispensada hoy","editor.entities.desiccant":"Desecante"};var j3={"card.name":"Distributeur de croquettes","card.description":"Nourriture dans la gamelle, nourriture mang\xE9e aujourd'hui et un bouton pour nourrir votre animal.","card.in_bowl":"{value} dans la gamelle","card.eaten_today":"{value} mang\xE9s aujourd'hui","card.progress":"{value} du programme","card.of_goal":"{value} sur {goal}","card.percent_of_goal":"{value} de {goal}","card.goal_percent":"{value} de l'objectif","card.no_records":"Aucun enregistrement aujourd'hui","card.next_feeding":"Prochain repas {time}","card.feed":"Nourrir","card.portions":"Portions","card.portion":"portion","card.portions_unit":"portions","card.grams":"\u2248 {grams} g","card.no_feeder":"Choisissez un distributeur ou ses entit\xE9s","card.device_not_found":"Ce distributeur n'existe plus","label.bowl":"Dans la gamelle","label.eaten":"Mang\xE9 aujourd'hui","label.progress":"Programme","label.eaten_of":"Mang\xE9 sur {goal}","label.goal":"Objectif du jour","label.next":"Prochain repas","label.state":"\xC9tat","day.pending":"Programm\xE9","day.dispensed":"Distribu\xE9","day.skipped":"Ignor\xE9 aujourd'hui","day.failed":"\xC9chec","day.food_stuck":"Nourriture bloqu\xE9e","day.out_of_food":"Plus de nourriture","day.bowl_full":"Gamelle pleine","day.interrupted_by_update":"Interrompu par une mise \xE0 jour","day.app":"Distribu\xE9 \xE0 distance","day.button":"Distribu\xE9 \xE0 la main","day.meal":"A mang\xE9","editor.source":"Source des donn\xE9es","editor.source.device":"Distributeur","editor.source.entities":"Entit\xE9s","editor.device":"Distributeur","editor.entities":"Entit\xE9s","editor.entities.status":"\xC9tat","editor.entities.bowl":"Nourriture dans la gamelle","editor.entities.eaten":"Nourriture mang\xE9e aujourd'hui","editor.entities.goal":"Objectif de nourriture du jour","editor.entities.goal_helper":"Un capteur ou un nombre \xE0 vous, en grammes","editor.entities.progress":"Progression du programme","editor.entities.next":"Prochain repas","editor.entities.next_helper":"Un calendrier ou un capteur d'horodatage","editor.entities.log":"Journal des repas","editor.entities.log_helper":"Facultatif, pour le graphique. Sans lui, le graphique utilise l'historique de la nourriture mang\xE9e aujourd'hui","editor.entities.plan":"Repas programm\xE9s","editor.entities.plan_helper":"Facultatif, pour les repas du jour : le capteur des repas restants aujourd'hui","editor.entities.portions":"Portions \xE0 distribuer","editor.entities.feed":"Bouton pour nourrir","editor.entities.problems":"Alertes","editor.entities.problems_helper":"Affich\xE9es tant qu'elles sont actives","editor.layout":"Disposition","editor.layout.tile":"Tuile","editor.layout.overview":"Aper\xE7u","editor.layout.dial":"Cadran","editor.layout.graph":"Graphique","editor.layout.day":"Programme du jour","editor.displayed_elements":"\xC9l\xE9ments affich\xE9s","editor.element.icon":"Ic\xF4ne","editor.element.name":"Nom","editor.element.state":"\xC9tat et alertes","editor.element.bowl":"Nourriture dans la gamelle","editor.element.eaten":"Nourriture mang\xE9e aujourd'hui","editor.element.goal":"Objectif de nourriture","editor.element.progress":"Progression du programme","editor.element.next":"Prochain repas","editor.element.graph":"Graphique du jour","editor.element.plan":"Repas du jour","editor.element.meals":"Ce que votre animal a mang\xE9","editor.element.portions":"Portions","editor.element.feed":"Bouton pour nourrir","editor.goal_entity":"Autre objectif de nourriture","editor.goal_entity_helper":"Par d\xE9faut, la nourriture programm\xE9e aujourd'hui","editor.dial_value":"L'arc mesure","editor.dial_value.goal":"Objectif","editor.dial_value.progress":"Programme","editor.style":"Style","editor.appearance":"Cadre","editor.appearance.card":"Carte","editor.appearance.plain":"Sans cadre, comme more-info","editor.controls":"Commandes","editor.portions_control":"Commande des portions","editor.portions_control.buttons":"Boutons","editor.portions_control.select":"Segments","editor.portions_control.slider":"Curseur","editor.action_name":"Texte du bouton","stats.card_name":"Statistiques du distributeur","stats.card_description":"Ce que votre animal a mang\xE9 chaque jour, avec la moyenne, l'objectif et l'\xE9tat du distributeur.","stats.so_far":"{day}, jusqu'ici","stats.so_far_short":"jusqu'ici","stats.no_data":"Aucune donn\xE9e","stats.days":"{days} jours","stats.chart":"Nourriture de chaque jour","stats.average":"Moyenne","stats.average_of":"Moyenne sur {days} jours","stats.highest":"Maximum","stats.lowest":"Minimum","stats.last_meal":"Dernier repas","stats.dispensed":"Distribu\xE9 aujourd'hui","stats.desiccant":"D\xE9shydratant","editor.days":"Jours affich\xE9s","editor.element.total":"Nourriture du jour choisi","editor.days_control":"Changer les jours depuis la carte","editor.days_control_helper":"Sans cette option, la carte affiche toujours les jours choisis ici","editor.element.chart":"Graphique de chaque jour","editor.element.average":"Moyenne","editor.element.highest":"Jour avec le plus de nourriture","editor.element.lowest":"Jour avec le moins de nourriture","editor.element.last_meal":"Derni\xE8re fois qu'il a mang\xE9","editor.element.dispensed":"Nourriture distribu\xE9e aujourd'hui","editor.element.desiccant":"D\xE9shydratant","editor.entities.eaten_helper":"Un capteur avec des statistiques, pour avoir les jours pr\xE9c\xE9dents","editor.entities.log_stats_helper":"Facultatif, pour la derni\xE8re fois qu'il a mang\xE9","editor.entities.dispensed":"Nourriture distribu\xE9e aujourd'hui","editor.entities.desiccant":"D\xE9shydratant"};var K3={"card.name":"Distributore di cibo","card.description":"Cibo nella ciotola, cibo mangiato oggi e un pulsante per nutrire il tuo animale.","card.in_bowl":"{value} nella ciotola","card.eaten_today":"{value} mangiati oggi","card.progress":"{value} del programma","card.of_goal":"{value} su {goal}","card.percent_of_goal":"{value} di {goal}","card.goal_percent":"{value} dell'obiettivo","card.no_records":"Nessuna registrazione oggi","card.next_feeding":"Prossimo pasto {time}","card.feed":"Nutri","card.portions":"Porzioni","card.portion":"porzione","card.portions_unit":"porzioni","card.grams":"\u2248 {grams} g","card.no_feeder":"Scegli un distributore o le sue entit\xE0","card.device_not_found":"Questo distributore non esiste pi\xF9","label.bowl":"Nella ciotola","label.eaten":"Mangiato oggi","label.progress":"Programma","label.eaten_of":"Mangiato su {goal}","label.goal":"Obiettivo di oggi","label.next":"Prossimo pasto","label.state":"Stato","day.pending":"Programmato","day.dispensed":"Erogato","day.skipped":"Saltato oggi","day.failed":"Non riuscito","day.food_stuck":"Cibo incastrato","day.out_of_food":"Cibo esaurito","day.bowl_full":"Ciotola piena","day.interrupted_by_update":"Interrotto da un aggiornamento","day.app":"Erogato a distanza","day.button":"Erogato a mano","day.meal":"Ha mangiato","editor.source":"Origine dei dati","editor.source.device":"Distributore","editor.source.entities":"Entit\xE0","editor.device":"Distributore","editor.entities":"Entit\xE0","editor.entities.status":"Stato","editor.entities.bowl":"Cibo nella ciotola","editor.entities.eaten":"Cibo mangiato oggi","editor.entities.goal":"Obiettivo di cibo di oggi","editor.entities.goal_helper":"Un tuo sensore o numero, in grammi","editor.entities.progress":"Avanzamento del programma","editor.entities.next":"Prossimo pasto","editor.entities.next_helper":"Un calendario o un sensore di data e ora","editor.entities.log":"Registro di alimentazione","editor.entities.log_helper":"Facoltativo, per il grafico. Senza, il grafico usa lo storico del cibo mangiato oggi","editor.entities.plan":"Pasti programmati","editor.entities.plan_helper":"Facoltativo, per i pasti del giorno: il sensore dei pasti rimanenti oggi","editor.entities.portions":"Porzioni da erogare","editor.entities.feed":"Pulsante per nutrire","editor.entities.problems":"Avvisi","editor.entities.problems_helper":"Mostrati finch\xE9 sono attivi","editor.layout":"Layout","editor.layout.tile":"Riquadro","editor.layout.overview":"Panoramica","editor.layout.dial":"Circolare","editor.layout.graph":"Grafico","editor.layout.day":"Piano del giorno","editor.displayed_elements":"Elementi visualizzati","editor.element.icon":"Icona","editor.element.name":"Nome","editor.element.state":"Stato e avvisi","editor.element.bowl":"Cibo nella ciotola","editor.element.eaten":"Cibo mangiato oggi","editor.element.goal":"Obiettivo di cibo","editor.element.progress":"Avanzamento del programma","editor.element.next":"Prossimo pasto","editor.element.graph":"Grafico del giorno","editor.element.plan":"Pasti del giorno","editor.element.meals":"Cosa ha mangiato il tuo animale","editor.element.portions":"Porzioni","editor.element.feed":"Pulsante per nutrire","editor.goal_entity":"Altro obiettivo di cibo","editor.goal_entity_helper":"Di norma, il cibo programmato per oggi","editor.dial_value":"L'arco misura","editor.dial_value.goal":"Obiettivo","editor.dial_value.progress":"Programma","editor.style":"Stile","editor.appearance":"Cornice","editor.appearance.card":"Scheda","editor.appearance.plain":"Senza cornice, come more-info","editor.controls":"Controlli","editor.portions_control":"Controllo delle porzioni","editor.portions_control.buttons":"Pulsanti","editor.portions_control.select":"Segmenti","editor.portions_control.slider":"Cursore","editor.action_name":"Testo del pulsante","stats.card_name":"Statistiche del distributore","stats.card_description":"Quanto ha mangiato il tuo animale ogni giorno, con la media, l'obiettivo e lo stato del distributore.","stats.so_far":"{day}, finora","stats.so_far_short":"finora","stats.no_data":"Nessun dato","stats.days":"{days} giorni","stats.chart":"Cibo di ogni giorno","stats.average":"Media","stats.average_of":"Media di {days} giorni","stats.highest":"Massimo","stats.lowest":"Minimo","stats.last_meal":"Ultimo pasto","stats.dispensed":"Erogato oggi","stats.desiccant":"Essiccante","editor.days":"Giorni mostrati","editor.element.total":"Cibo del giorno scelto","editor.days_control":"Cambiare i giorni dalla scheda","editor.days_control_helper":"Senza questa opzione, la scheda mostra sempre i giorni scelti qui","editor.element.chart":"Grafico di ogni giorno","editor.element.average":"Media","editor.element.highest":"Giorno con pi\xF9 cibo","editor.element.lowest":"Giorno con meno cibo","editor.element.last_meal":"Ultima volta che ha mangiato","editor.element.dispensed":"Cibo erogato oggi","editor.element.desiccant":"Essiccante","editor.entities.eaten_helper":"Un sensore con statistiche, per avere i giorni precedenti","editor.entities.log_stats_helper":"Facoltativo, per l'ultima volta che ha mangiato","editor.entities.dispensed":"Cibo erogato oggi","editor.entities.desiccant":"Essiccante"};var P2={"card.name":"Comedouro","card.description":"Comida na tigela, comida ingerida hoje e um bot\xE3o para alimentar o seu animal.","card.in_bowl":"{value} na tigela","card.eaten_today":"{value} comidos hoje","card.progress":"{value} do programa","card.of_goal":"{value} de {goal}","card.percent_of_goal":"{value} de {goal}","card.goal_percent":"{value} da meta","card.no_records":"Sem registos hoje","card.next_feeding":"Pr\xF3xima refei\xE7\xE3o {time}","card.feed":"Alimentar","card.portions":"Por\xE7\xF5es","card.portion":"por\xE7\xE3o","card.portions_unit":"por\xE7\xF5es","card.grams":"\u2248 {grams} g","card.no_feeder":"Escolha um comedouro ou as suas entidades","card.device_not_found":"Este comedouro j\xE1 n\xE3o existe","label.bowl":"Na tigela","label.eaten":"Comido hoje","label.progress":"Programa","label.eaten_of":"Comido de {goal}","label.goal":"Meta de hoje","label.next":"Pr\xF3xima refei\xE7\xE3o","label.state":"Estado","day.pending":"Programada","day.dispensed":"Dispensada","day.skipped":"Ignorada hoje","day.failed":"Falhou","day.food_stuck":"Comida encravada","day.out_of_food":"Sem comida","day.bowl_full":"Tigela cheia","day.interrupted_by_update":"Interrompida por uma atualiza\xE7\xE3o","day.app":"Dispensada \xE0 dist\xE2ncia","day.button":"Dispensada \xE0 m\xE3o","day.meal":"Comeu","editor.source":"Origem dos dados","editor.source.device":"Comedouro","editor.source.entities":"Entidades","editor.device":"Comedouro","editor.entities":"Entidades","editor.entities.status":"Estado","editor.entities.bowl":"Comida na tigela","editor.entities.eaten":"Comida ingerida hoje","editor.entities.goal":"Meta de comida de hoje","editor.entities.goal_helper":"Um sensor ou um n\xFAmero seu, em gramas","editor.entities.progress":"Progresso do programa","editor.entities.next":"Pr\xF3xima refei\xE7\xE3o","editor.entities.next_helper":"Um calend\xE1rio ou um sensor de data e hora","editor.entities.log":"Registo de alimenta\xE7\xE3o","editor.entities.log_helper":"Opcional, para o gr\xE1fico. Sem ele, o gr\xE1fico usa o hist\xF3rico da comida ingerida hoje","editor.entities.plan":"Refei\xE7\xF5es programadas","editor.entities.plan_helper":"Opcional, para as refei\xE7\xF5es do dia: o sensor das refei\xE7\xF5es restantes hoje","editor.entities.portions":"Por\xE7\xF5es a dispensar","editor.entities.feed":"Bot\xE3o para alimentar","editor.entities.problems":"Alertas","editor.entities.problems_helper":"Mostrados enquanto est\xE3o ativos","editor.layout":"Esquema","editor.layout.tile":"Mosaico","editor.layout.overview":"Resumo","editor.layout.dial":"Circular","editor.layout.graph":"Gr\xE1fico","editor.layout.day":"Plano do dia","editor.displayed_elements":"Elementos vis\xEDveis","editor.element.icon":"\xCDcone","editor.element.name":"Nome","editor.element.state":"Estado e alertas","editor.element.bowl":"Comida na tigela","editor.element.eaten":"Comida ingerida hoje","editor.element.goal":"Meta de comida","editor.element.progress":"Progresso do programa","editor.element.next":"Pr\xF3xima refei\xE7\xE3o","editor.element.graph":"Gr\xE1fico do dia","editor.element.plan":"Refei\xE7\xF5es do dia","editor.element.meals":"O que o seu animal comeu","editor.element.portions":"Por\xE7\xF5es","editor.element.feed":"Bot\xE3o para alimentar","editor.goal_entity":"Outra meta de comida","editor.goal_entity_helper":"Por predefini\xE7\xE3o, a comida programada para hoje","editor.dial_value":"O arco mede","editor.dial_value.goal":"Meta de comida","editor.dial_value.progress":"Programa","editor.style":"Estilo","editor.appearance":"Moldura","editor.appearance.card":"Cart\xE3o","editor.appearance.plain":"Sem moldura, como o more-info","editor.controls":"Controlos","editor.portions_control":"Controlo das por\xE7\xF5es","editor.portions_control.buttons":"Bot\xF5es","editor.portions_control.select":"Segmentos","editor.portions_control.slider":"Controlo deslizante","editor.action_name":"Texto do bot\xE3o","stats.card_name":"Estat\xEDsticas do comedouro","stats.card_description":"O que o seu animal comeu em cada dia, com a m\xE9dia, a meta e o estado do comedouro.","stats.so_far":"{day}, at\xE9 agora","stats.so_far_short":"at\xE9 agora","stats.no_data":"Sem dados","stats.days":"{days} dias","stats.chart":"Comida de cada dia","stats.average":"M\xE9dia","stats.average_of":"M\xE9dia de {days} dias","stats.highest":"M\xE1ximo","stats.lowest":"M\xEDnimo","stats.last_meal":"\xDAltima refei\xE7\xE3o","stats.dispensed":"Dispensado hoje","stats.desiccant":"Dessecante","editor.days":"Dias mostrados","editor.element.total":"Comida do dia escolhido","editor.days_control":"Mudar os dias no cart\xE3o","editor.days_control_helper":"Sem esta op\xE7\xE3o, o cart\xE3o mostra sempre os dias escolhidos aqui","editor.element.chart":"Gr\xE1fico de cada dia","editor.element.average":"M\xE9dia","editor.element.highest":"Dia com mais comida","editor.element.lowest":"Dia com menos comida","editor.element.last_meal":"\xDAltima vez que comeu","editor.element.dispensed":"Comida dispensada hoje","editor.element.desiccant":"Dessecante","editor.entities.eaten_helper":"Um sensor com estat\xEDsticas, para ter os dias anteriores","editor.entities.log_stats_helper":"Opcional, para a \xFAltima vez que comeu","editor.entities.dispensed":"Comida dispensada hoje","editor.entities.desiccant":"Dessecante"};var q3={...P2,"card.name":"Alimentador","card.description":"Comida na tigela, comida consumida hoje e um bot\xE3o para alimentar seu pet.","card.progress":"{value} da programa\xE7\xE3o","card.no_records":"Sem registros hoje","card.no_feeder":"Escolha um alimentador ou suas entidades","card.device_not_found":"Este alimentador n\xE3o existe mais","label.progress":"Programa\xE7\xE3o","label.state":"Status","day.skipped":"Pulada hoje","day.food_stuck":"Comida presa","editor.source.device":"Alimentador","editor.device":"Alimentador","editor.entities.status":"Status","editor.entities.eaten":"Comida consumida hoje","editor.entities.progress":"Progresso da programa\xE7\xE3o","editor.entities.log":"Registro de alimenta\xE7\xE3o","editor.entities.log_helper":"Opcional, para o gr\xE1fico. Sem ele, o gr\xE1fico usa o hist\xF3rico da comida consumida hoje","editor.layout":"Layout","editor.layout.tile":"Bloco","editor.element.state":"Status e alertas","editor.element.eaten":"Comida consumida hoje","editor.element.progress":"Progresso da programa\xE7\xE3o","editor.element.meals":"O que seu pet comeu","editor.goal_entity_helper":"Por padr\xE3o, a comida programada para hoje","editor.dial_value.progress":"Programa\xE7\xE3o","editor.controls":"Controles","editor.portions_control":"Controle das por\xE7\xF5es","editor.portions_control.slider":"Controle deslizante","stats.card_name":"Estat\xEDsticas do alimentador","stats.card_description":"O que seu animal comeu em cada dia, com a m\xE9dia, a meta e o estado do alimentador."};var Y3={de:z3,en:D5,es:Q3,fr:j3,it:K3,pt:P2,"pt-BR":q3},A4=()=>(document.querySelector("home-assistant")?.hass?.language??document.documentElement.lang)||"en",v=(C,H,V={})=>{let L=C?.language??A4();return(Y3[L]??Y3[L.split("-")[0]]??D5)[H].replace(/\{(\w+)\}/g,(M,r)=>String(V[r]??""))};var d4=["entities","devices","locale","localize","formatEntityState","formatEntityStateToParts","formatEntityName"],T2=(C,H,V)=>d4.some(L=>C[L]!==H[L])||V.some(L=>C.states[L]!==H.states[L]),B2=async()=>{if(customElements.get("ha-form"))return;await window.loadCardHelpers?.(),await customElements.get("hui-tile-card")?.getConfigElement?.()},F2=(C,H,V)=>C.config.state==="NOT_RUNNING"?C.localize("ui.panel.lovelace.warning.starting"):V.length?C.localize("ui.card.common.entity_not_found"):H&&!C.devices[H]?v(C,"card.device_not_found"):v(C,"card.no_feeder");var J3="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var X3="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var C0="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var H0="M10 3H14V14H10V3M10 21V17H14V21H10Z";var V0="M15 5H18L16.5 7L15 5M5 2H19C20.11 2 21 2.9 21 4V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V4C3 2.9 3.9 2 5 2M5 4V8H19V4H5M5 20H19V10H5V20M7 12H17V14H7V12M7 16H17V18H7V16Z";var _2="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";var L0="M19,13H5V11H19V13Z";var e0="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M7,13H17V11H7";var R2="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var M0="M8.35,3C9.53,2.83 10.78,4.12 11.14,5.9C11.5,7.67 10.85,9.25 9.67,9.43C8.5,9.61 7.24,8.32 6.87,6.54C6.5,4.77 7.17,3.19 8.35,3M15.5,3C16.69,3.19 17.35,4.77 17,6.54C16.62,8.32 15.37,9.61 14.19,9.43C13,9.25 12.35,7.67 12.72,5.9C13.08,4.12 14.33,2.83 15.5,3M3,7.6C4.14,7.11 5.69,8 6.5,9.55C7.26,11.13 7,12.79 5.87,13.28C4.74,13.77 3.2,12.89 2.41,11.32C1.62,9.75 1.9,8.08 3,7.6M21,7.6C22.1,8.08 22.38,9.75 21.59,11.32C20.8,12.89 19.26,13.77 18.13,13.28C17,12.79 16.74,11.13 17.5,9.55C18.31,8 19.86,7.11 21,7.6M19.33,18.38C19.37,19.32 18.65,20.36 17.79,20.75C16,21.57 13.88,19.87 11.89,19.87C9.9,19.87 7.76,21.64 6,20.75C5,20.26 4.31,18.96 4.44,17.88C4.62,16.39 6.41,15.59 7.47,14.5C8.88,13.09 9.88,10.44 11.89,10.44C13.89,10.44 14.95,13.05 16.3,14.5C17.41,15.72 19.26,16.75 19.33,18.38Z";var r0="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var E2="M11,13.5V21.5H3V13.5H11M12,2L17.5,11H6.5L12,2M17.5,13C20,13 22,15 22,17.5C22,20 20,22 17.5,22C15,22 13,20 13,17.5C13,15 15,13 17.5,13Z";var D2="M4,9H20V11H4V9M4,13H14V15H4V13Z";var t0="M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 15L17.55 9.54L16.13 8.13L13 11.25V2H11V11.25L7.88 8.13L6.46 9.55L12 15Z";var n4=()=>{let C=document.body.querySelector("action-handler");if(C)return C;let H=document.createElement("action-handler");return document.body.appendChild(H),H},o0=F1(class extends r1{update(C,[H]){return n4().bind?.(C.element,H),B}render(C){return B}}),a1=C=>C!==void 0&&C.action!=="none",i0=(C,H,V)=>i1(C,"hass-action",{config:H,action:V}),E1=(C,H)=>i1(C,"hass-more-info",{entityId:H});var u=({config:C},H)=>P(C,H),m=({hass:C},H,V)=>v(C,H,V),D1=({host:C},H)=>V=>{V.stopPropagation(),E1(C,H)};var z="\u2014",Q=(C,H)=>{let{hass:V,feeder:L}=C,e=p(V,L.entities[H]);if(!(!e||!u(C,H)))return{stateObj:e,text:y(e)?V.formatEntityState(e):z}},N1=({hass:C},H)=>{if(!y(H))return{value:z};let V=C.formatEntityStateToParts(H),L=e=>V.filter(M=>M.type===e).map(M=>M.value).join("");return{value:L("value"),unit:L("unit")||void 0}},f1=C=>{let H=p(C.hass,C.feeder.entities.goal);return u(C,"goal")&&M2(H)?H:void 0},N2=C=>{let H=f1(C);return H?m(C,"label.eaten_of",{goal:C.hass.formatEntityState(H)}):m(C,"label.eaten")},N5=C=>{let{notice:H,next:V,main:L,entities:e}=C.feeder,M=r=>({label:m(C,"label.state"),value:r,line:r});return H&&u(C,"state")?M(H):V&&u(C,"next")?{label:m(C,"label.next"),value:V,line:m(C,"card.next_feeding",{time:V})}:u(C,"state")&&e.status?M(C.hass.formatEntityState(L)):void 0},$1=C=>N5(C)?.line,$2=({hass:C},H)=>C.entities[H.entity_id]?.platform===Y,I1=(C,H)=>!H||$2(C,H)?void 0:C.hass.entities[H.entity_id]?.icon??H.attributes.icon??"mdi:bowl-mix";var $5=(C,{stateObj:H,value:V})=>$2(C,H)?m(C,"card.grams",{grams:V*$3}):void 0,a0=(C,{stateObj:H,value:V})=>$2(C,H)?m(C,V===1?"card.portion":"card.portions_unit"):N1(C,H).unit,p4=(C,H)=>{let{hass:V,dispenser:L}=C,{value:e,min:M,max:r,stateObj:t}=H,o=t.state==="unavailable",a=A=>i`
    <ha-outlined-icon-button
      .label=${V.localize(`ui.components.number-buttons.${A>0?"increment":"decrement"}`)}
      .disabled=${o||(A>0?e>=r:e<=M)}
      @click=${()=>L.step(H,A)}
    >
      <ha-svg-icon .path=${A>0?r0:L0}></ha-svg-icon>
    </ha-outlined-icon-button>
  `,n=$5(C,H);return i`
    <div class="portions">
      <div class="stepper">
        ${a(-1)}
        <div class="amount" aria-live="polite">
          ${e} ${a0(C,H)}
          ${n?i`<small>${n}</small>`:d}
        </div>
        ${a(1)}
      </div>
    </div>
  `},m4=(C,{legend:H,stepper:V})=>{let{hass:L,portions:e,dispenser:M}=C;if(!e)return d;let r=J(C.config);if(r==="buttons"&&V)return p4(C,e);let{value:t,min:o,max:a,step:n,stateObj:A}=e,s=A.state==="unavailable",l=m(C,"card.portions"),f=a0(C,e),k1=[t,f].filter(Boolean).join(" "),j1=$5(C,e),p5=r==="slider"?[k1,j1]:[j1],k=K=>{K.stopPropagation(),K.detail.value!==void 0&&M.choose(Number(K.detail.value))};return i`
    <div class="portions">
      ${H&&r!=="buttons"?i`
              <div class="legend">
                <span>${l}</span>
                <span>${p5.filter(Boolean).join(" \xB7 ")}</span>
              </div>
            `:d}
      ${r==="buttons"?i`
              <ha-control-number-buttons
                .label=${l}
                .value=${t}
                .min=${o}
                .max=${a}
                .step=${n}
                .unit=${f}
                .locale=${L.locale}
                .disabled=${s}
                @value-changed=${k}
              ></ha-control-number-buttons>
            `:r==="slider"?i`
                <ha-control-slider
                  show-handle
                  .label=${l}
                  .value=${t}
                  .min=${o}
                  .max=${a}
                  .step=${n}
                  .unit=${f}
                  .locale=${L.locale}
                  .disabled=${s}
                  @value-changed=${k}
                ></ha-control-slider>
              `:i`
                <ha-control-select
                  .label=${l}
                  .value=${String(t)}
                  .options=${W3(e).map(K=>({value:String(K),label:String(K)}))}
                  .disabled=${s}
                  @value-changed=${k}
                ></ha-control-select>
              `}
    </div>
  `},l4=(C,{legend:H,weight:V})=>{let{hass:L,config:e,feeder:M,portions:r,dispenser:t}=C,o=p(L,M.entities.feed);if(!o||!u(C,"feed"))return d;let a=J(e)==="slider"&&!H?r:void 0,n=V&&r&&J(e)==="buttons"?$5(C,r):void 0,A=s=>{s.stopPropagation();let l=s.currentTarget;t.feed(l.querySelector("ha-action-result"))};return i`
    <ha-control-button
      class="feed"
      .disabled=${o.state==="unavailable"||M.dispensing}
      @click=${A}
    >
      <ha-action-result>
        <span class="label">
          <ha-state-icon .stateObj=${o}></ha-state-icon>
          ${e.action_name||m(C,"card.feed")}${a?` (${a.value})`:d}
          ${n?i`<small>${n}</small>`:d}
        </span>
      </ha-action-result>
    </ha-control-button>
  `},X=(C,H={})=>{let V=m4(C,H),L=l4(C,H);return V===d&&L===d?d:i`<div class="controls">${V}${L}</div>`},A0=Z`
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
    /* Without room for the weight, it wraps to a line that isn't seen. */
    .feed .label:has(small) {
      flex-wrap: wrap;
      height: 20px;
      line-height: 20px;
      overflow: hidden;
    }
    .feed:has(small) {
      --control-button-padding: 8px 4px;
    }
    .feed .label small {
      font-size: var(--ha-font-size-s);
      font-weight: var(--ha-font-weight-normal);
      color: var(--secondary-text-color);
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
`;var d0=C=>{let{hass:H,feeder:V}=C,L=f1(C),e=y2(p(H,V.entities.eaten),L);return!L||e===void 0?d:i`
    <button type="button" class="goal" @click=${D1(C,L.entity_id)}>
      <span class="legend">
        <span>${m(C,"label.goal")}</span>
        <span>
          ${m(C,"card.percent_of_goal",{value:O2(H,e),goal:H.formatEntityState(L)})}
        </span>
      </span>
      <span class="track">
        <span
          class="fill"
          style=${u1({width:`${Math.min(100,e)}%`})}
        ></span>
      </span>
    </button>
  `},n0=Z`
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
`;var p0=({host:C,feeder:H},V,L)=>i0(C,{entity:H.main.entity_id,...L},V.detail.action),I5=C=>H=>{let{tap_action:V,hold_action:L,double_tap_action:e}=C.config;p0(C,H,{tap_action:V,hold_action:L,double_tap_action:e})},s4=C=>H=>{let{config:V}=C;if(H.stopPropagation(),H.detail.action==="tap"&&!a1(V.icon_tap_action)){I5(C)(H);return}p0(C,H,{tap_action:V.icon_tap_action,hold_action:V.icon_hold_action,double_tap_action:V.icon_double_tap_action})},m0=C=>{let{tap_action:H,hold_action:V,double_tap_action:L}=C;return!H||[H,V,L].some(a1)},l0=({hold_action:C,double_tap_action:H})=>({hasHold:a1(C),hasDoubleClick:a1(H)}),W1=C=>{let{config:H,feeder:V}=C;return m0(H)?i`
    <div
      class="background"
      role="button"
      tabindex="0"
      aria-label=${V.name}
      @action=${I5(C)}
      ${o0(l0(H))}
    >
      <ha-ripple></ha-ripple>
    </div>
  `:d},W5=C=>{let{hass:H,config:V,feeder:L}=C,{entities:e,main:M,alert:r,dispensing:t}=L,o=r||t,a=p(H,e.bowl)??M;return i`
    <ha-state-icon
      slot="icon"
      class="icon"
      .icon=${o?void 0:V.icon??I1(C,a)}
      .stateObj=${r?.stateObj??(t?M:a)}
    ></ha-state-icon>
  `},x4=C=>{let{config:H,feeder:V}=C;return i`
    <ha-tile-icon
      slot="icon"
      .interactive=${!H.icon_tap_action||[H.icon_tap_action,H.icon_hold_action,H.icon_double_tap_action].some(a1)}
      .accessibleLabel=${V.name}
      .actionHandlerOptions=${{hasHold:a1(H.icon_hold_action),hasDoubleClick:a1(H.icon_double_tap_action)}}
      @action=${s4(C)}
    >
      ${W5(C)}
      ${V.alert?i`
              <ha-tile-badge>
                <ha-svg-icon .path=${H0}></ha-svg-icon>
              </ha-tile-badge>
            `:d}
    </ha-tile-icon>
  `},G1=(C,H,V)=>{let{config:L,feeder:e}=C,M=u(C,"name")?e.name:void 0,r=u(C,"icon");return!r&&!M&&!H?i`<div class="content bare">${V}</div>`:i`
    <ha-tile-container
      style=${`--natural-height:${C.naturalHeight}px`}
      .fixedInfoHeight=${C.fixedHeight}
      .interactive=${m0(L)}
      .actionHandlerOptions=${l0(L)}
      @action=${I5(C)}
    >
      ${r?x4(C):d}
      <ha-tile-info slot="info">
        ${M?i`<span slot="primary">${M}</span>`:d}
        ${H?i`<span slot="secondary">${H}</span>`:d}
      </ha-tile-info>
      <div slot="features" class="content">${V}</div>
    </ha-tile-container>
  `},I2=Z`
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
`;var s0={pending:C0,dispensed:X3,manual:t0,failed:J3,skipped:e0,meal:M0},v4=["food_stuck","out_of_food","bowl_full","interrupted_by_update"],x0=C=>{let H=v4.find(V=>V===C);return H?`day.${H}`:"day.failed"},Z4={app:"day.app",button:"day.button"},u4=12e4,v0=C=>Array.isArray(C)?C:[],c4=C=>v0(C?.attributes.feedings).map(({time:H,portions:V,state:L,result:e})=>{let M=["pending","dispensed","skipped"].find(r=>r===L);return{kind:M??"failed",time:new Date(H??NaN),label:M?`day.${M}`:x0(e),portions:V,stateObj:C}}),S4=C=>v0(C?.attributes.records).map(({time:H,type:V,grams:L,portions:e,source:M,result:r})=>{let t={time:new Date(H??NaN),stateObj:C};if(V==="meal")return{...t,kind:"meal",label:"day.meal",grams:L??0};let o={portions:e??void 0};if(r&&r!=="ok")return{...t,...o,kind:"failed",label:x0(r)};let a=Z4[M??""];return{...t,...o,kind:a?"manual":"dispensed",label:a??"day.dispensed"}}),Z0=(C,H,V)=>{let L=V.plan?c4(p(C,H.plan)):[],e=S4(p(C,H.log)).filter(M=>M.kind==="meal"?V.meals:V.plan&&(M.kind==="manual"||!L.some(({time:r})=>Math.abs(r.getTime()-M.time.getTime())<=u4)));return[...L,...e].filter(({time:M})=>!isNaN(M.getTime())).sort((M,r)=>r.time.getTime()-M.time.getTime())};var W=C=>C.reduce((H,V)=>H+V+12,0),U1=C=>Math.max(1,Math.ceil((C+8)/64)),r2=C=>C*64-8;var c0=28,h4=(C,{grams:H,portions:V})=>H!==void 0?`${H} g`:V?`${V} ${m(C,V===1?"card.portion":"card.portions_unit")}`:"",A1=C=>{let{hass:H,feeder:V}=C,L=u(C,"plan"),e=u(C,"meals");if(!L&&!e)return d;let M=Z0(H,V.entities,{plan:L,meals:e});return M.length?i`
    <div class="entries" style=${`--entries:${M.length}`}>
      ${M.map(r=>{let t=m(C,r.label);return i`
          <button
            type="button"
            class="entry ${r.kind}"
            title=${t}
            @click=${D1(C,r.stateObj.entity_id)}
          >
            <span class="time">${S1(H,r.time)}</span>
            <ha-svg-icon .path=${s0[r.kind]}></ha-svg-icon>
            <span class="label">${t}</span>
            <span class="value">${h4(C,r)}</span>
          </button>
        `})}
    </div>
  `:i`<p class="empty">${m(C,"card.no_records")}</p>`},S0=({has:C})=>C("plan","meals")?{height:5*c0+12,minHeight:2*c0+12}:{height:0},h0=Z`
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
    /* With height to spare, a short list leaves the controls at the bottom. */
    .tall.has-day .controls {
      margin-top: auto;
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
`;var f0=["bowl","eaten","progress"],W2=(C,{goal:H=!1}={})=>{let V=f0.flatMap(L=>{let e=Q(C,L);return e?[{element:L,...e}]:[]});return V.length?i`
    <div class="metrics">
      ${V.map(({element:L,stateObj:e,text:M})=>i`
          <button
            type="button"
            class="metric ${L}"
            @click=${D1(C,e.entity_id)}
          >
            <span class="value">${M}</span>
            <span class="label">
              ${L==="eaten"&&H?N2(C):m(C,`label.${L}`)}
            </span>
            <ha-ripple></ha-ripple>
          </button>
        `)}
    </div>
  `:d},G2=({has:C,narrow:H})=>{let V=C(...f0);return V?[H?V*24-4:44]:[]},U2=Z`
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
`;var c=(C,H,V,L,e,M=Math.min(V,L)/2)=>`<rect x="${C}" y="${H}" width="${V}" height="${L}" rx="${M}" fill="INK" fill-opacity="${e}"/>`,G5=(C,H)=>`<path d="${C}" fill="none" stroke="INK" stroke-opacity="${H}" stroke-width="4" stroke-linecap="round"/>`,z2=c(8,8,12,12,.32)+c(24,9,28,4,.32)+c(24,16,42,3,.12);var f4=28,g0={render:C=>G1(C,$1(C),i`
        ${W2(C)} ${d0(C)} ${A1(C)}
        ${X(C)}
      `),height:C=>({height:(C.has("icon","name","state","next")?56:12)+W([...G2(C),...C.has("goal")?[f4]:[],...C.controls])}),preview:c(8,8,26,5,.32)+c(8,17,78,4,.12)+c(8,17,52,4,.32)+[27,36,45].map((C,H)=>c(8,C,6,6,H?.32:.12)+c(18,C+1.5,34,3,.12)+c(72,C+1.5,14,3,.12)).join("")};var g4=40,O4=20,y4=48,b4=C=>{let{hass:H,config:V,feeder:L}=C,{eaten:e,goal:M,progress:r}=L.entities,t=V.dial_value==="progress"?void 0:y2(p(H,e),p(H,M));if(t!==void 0)return{label:m(C,"label.goal"),text:m(C,"card.goal_percent",{value:O2(H,t)}),value:t};let o=m(C,"label.progress"),a=p(H,r);return y(a)?{label:o,text:`${o} ${H.formatEntityState(a)}`,value:Number(a.state)}:{label:o,text:`${o} ${z}`}},k4=C=>{let H=Number(C.state);return y(C)&&!isNaN(H)?i`
        <ha-big-number
          .value=${H}
          .unit=${C.attributes.unit_of_measurement}
          .formatOptions=${{maximumFractionDigits:0}}
        ></ha-big-number>
      `:i`<p>${z}</p>`},w4=C=>{let H=Q(C,"bowl"),V=Q(C,"eaten"),L=V??H;return i`
    <div class="info">
      ${L?i`
              <p class="primary">
                ${V?N2(C):m(C,"label.bowl")}
              </p>
              ${k4(L.stateObj)}
            `:d}
      ${V&&H?i`
              <p class="secondary">
                <ha-state-icon
                  .icon=${I1(C,H.stateObj)}
                  .stateObj=${H.stateObj}
                ></ha-state-icon>
                ${m(C,"card.in_bowl",{value:H.text})}
              </p>
            `:d}
    </div>
  `},P4=({label:C,value:H})=>i`
  <div class="current">
    <p class="label">${C}</p>
    <p class="value">${H}</p>
  </div>
`,O0={render:C=>{let H=b4(C),V=N5(C),{tall:L}=C;return i`
      ${W1(C)}
      <div class="content">
        ${u(C,"name")?i`<p class="title">${C.feeder.name}</p>`:d}
        ${L&&V?P4(V):d}
        <div class="gauge-area">
          <div class="gauge">
            <ha-control-circular-slider
              readonly
              .label=${H.label}
              .value=${H.value&&Math.min(100,H.value)}
              .min=${0}
              .max=${100}
            ></ha-control-circular-slider>
            ${w4(C)}
            ${u(C,"progress")?i`<div class="foot">${H.text}</div>`:d}
          </div>
        </div>
        ${!L&&V?i`<p class="state-line">${V.line}</p>`:d}
        ${A1(C)}
        ${X(C,{legend:!0,stepper:!L,weight:L})}
      </div>
    `},height:({has:C,narrow:H})=>{let V=(C("name")?g4:12)+W([...C("state","next")?[O4]:[],...C("portions")?[y4]:[],...C("feed")?[42]:[]]);return{height:V+(H?150:230),minHeight:V+140}},styles:Z`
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
        gap: min(2.5cqw, 8px);
        font-size: clamp(12px, 6cqw, 16px);
        line-height: var(--ha-line-height-normal);
        letter-spacing: 0.1px;
        --mdc-icon-size: 16px;
      }
      .gauge .info p {
        margin: 0;
        display: flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
      }
      .gauge .info :is(.primary, .secondary) {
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
      /* Wider than a phone, the controls don't stretch with the card. */
      @container (min-width: 500px) {
        .dial .controls {
          align-self: center;
          width: 345px;
        }
      }

      /*
       * With height to spare, the places and sizes of the native more-info of
       * a climate: what is current at the top, the dial centered in what is
       * left, and the controls in a row at the bottom.
       */
      .dial.tall {
        --feature-height: 48px;
      }
      .dial.tall .content {
        padding: 24px;
        gap: 24px;
        justify-content: space-between;
      }
      .current {
        flex: none;
        text-align: center;
      }
      .current p {
        margin: 0;
        line-height: var(--ha-line-height-condensed);
      }
      .current .label {
        margin-bottom: 4px;
        font-size: var(--ha-font-size-m);
        letter-spacing: 0.4px;
        opacity: 0.8;
      }
      .current .value {
        font-size: var(--ha-font-size-xl);
        font-weight: var(--ha-font-weight-medium);
      }
      .dial.tall .gauge-area {
        flex: 1 1 296px;
        max-height: none;
        align-items: center;
      }
      .dial.tall:not(.has-day) .gauge {
        width: min(100cqw, 100cqh, 320px);
      }
      .dial.tall:not(.has-day) .current + .gauge-area {
        margin-top: 16px;
      }
      /* The log goes up to the arc, into the empty part of its square. */
      .dial.tall.has-day .gauge {
        margin-bottom: calc(min(100cqw, 108cqh, 320px) * -0.074);
      }
      .dial.tall.fixed-height .entries {
        flex: 1000 1 140px;
      }
      .dial.tall p.empty {
        flex: none;
        text-align: center;
      }
      .dial.tall .controls {
        flex-flow: row wrap;
        justify-content: center;
      }
      .dial.tall .controls > * {
        flex: 1 1 130px;
      }
      /* The segments and the slider need the whole width. */
      .dial.tall .portions:has(.legend) {
        flex-basis: 100%;
      }
      .dial.tall .feed {
        max-width: calc(50% - 6px);
      }
      @container (max-width: 271px) {
        .dial.tall .feed {
          max-width: none;
        }
      }
    }
  `,preview:G5("M34.3 38.7 A18 18 0 1 1 59.7 38.7",.12)+G5("M34.3 38.7 A18 18 0 0 1 47 8",.32)+c(39,23,16,6,.32)+c(8,46,78,8,.32,3)};var Q2=40,j2=40,K2=24,q2=(C,H)=>C||H?i`
        <div class="header">
          ${C?i`<span class="name">${C}</span>`:d}
          ${H??d}
        </div>
      `:d,Y2=({host:C},H)=>H.length?i`
        <div class="rows">
          ${H.map(V=>i`
              <button
                type="button"
                class=${U({row:!0,alert:!!V.alert})}
                @click=${L=>{L.stopPropagation(),E1(C,V.stateObj.entity_id)}}
              >
                <ha-state-icon
                  .icon=${V.icon}
                  .stateObj=${V.stateObj}
                ></ha-state-icon>
                <span class="label">${V.label}</span>
                <span class="value">${V.text}</span>
              </button>
            `)}
        </div>
      `:d,J2=Z`
  @layer feeder {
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
  }
`;var T4=110,B4=C=>q2(u(C,"name")?C.feeder.name:void 0,u(C,"icon")?W5(C):void 0),F4=(C,{value:H,unit:V})=>{let L=f1(C),e=L?m(C,"card.of_goal",{value:"",goal:C.hass.formatEntityState(L)}).trim():V??"";return i`
    <div class="reading">
      ${H}
      <span class="unit">
        ${m(C,"card.eaten_today",{value:e}).trim()}
      </span>
    </div>
  `},_4=(C,H)=>{let{hass:V,hours:L=[]}=C,e=Math.max(...L,1);return i`
    <div class="chart">
      <div class="bars" role="img" aria-label=${m(C,"label.eaten")}>
        ${L.map((M,r)=>i`
            <div
              class="bar"
              style=${u1({height:`${M/e*100}%`})}
              title=${`${_5(V,r)}: ${Math.round(M)} ${H}`}
            ></div>
          `)}
      </div>
      <div class="axis" aria-hidden="true">
        ${[0,6,12,18].map(M=>i`
            <span style=${u1({left:`${M/24*100}%`})}
              >${_5(V,M)}</span
            >
          `)}
      </div>
    </div>
  `},R4=C=>{let{hass:H,feeder:V}=C,{entities:L,notice:e,next:M,alert:r}=V,t=p(H,L.next),o=!!(M&&t&&u(C,"next"));if(u(C,"state")&&(e||!o)){let a=r?.stateObj??p(H,L.status);return a&&{stateObj:a,label:m(C,"label.state"),text:e??H.formatEntityState(a),alert:!!r}}return o?{stateObj:t,label:m(C,"label.next"),text:M}:void 0},E4=C=>{let H=Q(C,"bowl"),V=Q(C,"progress"),L=[H&&{...H,label:m(C,"label.bowl"),icon:I1(C,H.stateObj)},V&&{...V,label:m(C,"label.progress")},R4(C)].filter(e=>!!e);return Y2(C,L)},y0={render:C=>{let H=Q(C,"eaten"),V=H&&N1(C,H.stateObj);return i`
      ${W1(C)}
      <div class="content">
        ${B4(C)} ${V?F4(C,V):d}
        ${u(C,"graph")?_4(C,V?.unit??"g"):d}
        ${E4(C)} ${A1(C)} ${X(C)}
      </div>
    `},height:({has:C,controls:H})=>({height:(C("icon","name")?Q2:12)+(C("eaten")?j2:0)+W([...C("graph")?[T4]:[],...new Array(C("bowl","progress")+Math.min(1,C("state","next"))).fill(K2),...H])}),styles:Z`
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
  `,preview:c(8,8,26,5,.32)+[6,12,3,18,9,14,5,10].map((C,H)=>c(8+H*10,40-C,8,C,.32,1.5)).join("")+c(8,46,37,8,.12,3)+c(49,46,37,8,.32,3)};var D4=20,b0={render:C=>G1(C,$1(C),i`
        ${W2(C,{goal:!0})} ${A1(C)}
        ${X(C,{legend:!0})}
      `),height:C=>{let{has:H,config:V}=C,L=J(V)==="buttons"?0:D4;return{height:(H("icon","name","state","next")?56:12)+W([...G2(C),...H("portions")?[42+L]:[],...H("feed")?[42]:[]])}},styles:Z`
    @layer feeder {
      .overview .controls {
        flex-direction: column;
        flex-wrap: nowrap;
      }
      .overview .controls > * {
        flex: none;
      }
    }
  `,preview:z2+[8,36,64].map(C=>c(C,25,18,5,.32)).join("")+[8,27.5,47,66.5].map(C=>c(C,35,17.5,8,.12,2)).join("")+c(8,46,78,8,.32,3)};var N4=(C,H)=>{let{hass:V}=C,L=f1(C);if(!L)return V.formatEntityState(H);let e=H.attributes.unit_of_measurement===L.attributes.unit_of_measurement;return m(C,"card.of_goal",{value:e?N1(C,H).value:V.formatEntityState(H),goal:V.formatEntityState(L)})},$4=[["bowl","card.in_bowl"],["eaten","card.eaten_today"],["progress","card.progress"]],I4=C=>{let{notice:H,next:V,unavailable:L}=C.feeder,e=[];if(H&&u(C,"state")&&e.push(H),!L){for(let[M,r]of $4){let t=Q(C,M);if(!t)continue;let o=M==="eaten"&&y(t.stateObj)?N4(C,t.stateObj):t.text;e.push(m(C,r,{value:o}))}V&&u(C,"next")&&e.push(m(C,"card.next_feeding",{time:V}))}return e.length?e.join(" \xB7 "):$1(C)},k0={render:C=>G1(C,I4(C),i`${X(C)}`),height:({has:C,controls:H})=>({height:(C("icon","name","state","bowl","eaten","progress","next")?56:12)+W(H)}),preview:z2+c(8,42,37,10,.12,3)+c(49,42,37,10,.32,3)};var n1={tile:k0,overview:b0,dial:O0,graph:y0,day:g0};var W4=9,G4=C=>{let H=(...M)=>M.filter(r=>P(C,r)).length,V=C.grid_options?.columns,L=typeof V=="number"&&V<W4,e=H("portions","feed");return{config:C,has:H,narrow:L,controls:new Array(L?e:Math.min(1,e)).fill(42)}},U5=C=>{let H=G4(C),{height:V,minHeight:L}=n1[R(C)].height(H),e=S0(H);return{rows:U1(V+e.height),minRows:U1((L??V)+(e.minHeight??0))}},z5=C=>{let{rows:H,minRows:V}=U5(C);return{columns:12,min_columns:6,rows:H,min_rows:V}},w0=C=>r2(U5(C).rows),P0=(C,H)=>H>=r2(Number(U5(C).rows)+1);var X2=Z`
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
`;var T0=[X2,I2,A0,U2,n0,h0,J2,...Object.values(n1).flatMap(({styles:C})=>C??[])];var B0,F0,_0,R0,E0,E,Q5,j5,K5,q5,L1=class extends(E0=N,R0=[q({attribute:!1})],_0=[q({attribute:!1})],F0=[$()],B0=[$()],E0){constructor(){super(...arguments);O(this,Q5,x(E,8,this)),x(E,11,this);O(this,j5,x(E,12,this)),x(E,15,this);O(this,K5,x(E,16,this)),x(E,19,this);O(this,q5,x(E,20,this,0)),x(E,23,this);w(this,"_dispenser",new w2(this,()=>this._changed()));w(this,"_hours",new k2(()=>this._changed()));w(this,"_height",0);w(this,"_resize",new ResizeObserver(()=>{let V=this._tall;this._height=this.clientHeight,this._tall!==V&&this._changed()}))}static async getConfigElement(){return await B2(),document.createElement(e2)}static getStubConfig(V){let L=t1(V);return L?{layout:"tile",device:L}:{layout:"tile",entities:{}}}get _fixedHeight(){return this.layout==="grid"&&this._config?.grid_options?.rows!=="auto"}get _tall(){return this._fixedHeight&&this._config!==void 0&&P0(this._config,this._height)}connectedCallback(){super.connectedCallback(),this._resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}setConfig(V){if(!V)throw new Error("Invalid configuration");S2(V),this._config=V}getCardSize(){return this._config?Number(z5(this._config).rows):2}getGridOptions(){return this._config?z5(this._config):{}}shouldUpdate(V){if(V.size>1||!V.has("hass"))return!0;let L=V.get("hass"),{hass:e,_config:M}=this;return!L||!e||!M?!0:T2(L,e,o1(I(e,M)))}willUpdate(){let{hass:V,_config:L}=this;if(!V||!L)return;let e=I(V,L);this._dispenser.settle(p(V,e.portions)),P(L,"graph")&&this._hours.update(V,e)}render(){let{hass:V,_config:L}=this;if(!V||!L)return d;let e=b2(V,L);if(!e){let s=o1(I(V,L));return i`
        <hui-warning>${F2(V,L.device,s)}</hui-warning>
      `}let{alert:M,dispensing:r,unavailable:t,entities:o}=e,a=R(L),n=this._fixedHeight,A=this._tall;return i`
      <ha-card
        role="group"
        aria-label=${e.name}
        class=${U({[a]:!0,plain:L.appearance==="plain","fixed-height":n,tall:A,"has-day":P(L,"plan")||P(L,"meals"),alert:!!M,error:M?.severity==="error",dispensing:r,unavailable:t})}
        style=${u1({"--feeder-color":L.color?f2(L.color):void 0})}
      >
        ${n1[a].render({host:this,hass:V,config:L,feeder:e,portions:P(L,"portions")?this._dispenser.read(p(V,o.portions)):void 0,dispenser:this._dispenser,hours:this._hours.hours,fixedHeight:n,naturalHeight:w0(L),tall:A})}
      </ha-card>
    `}_changed(){this._revision+=1}};E=P1(E0),Q5=new WeakMap,j5=new WeakMap,K5=new WeakMap,q5=new WeakMap,g(E,4,"hass",R0,L1,Q5),g(E,4,"layout",_0,L1,j5),g(E,4,"_config",F0,L1,K5),g(E,4,"_revision",B0,L1,q5),s1(E,L1),w(L1,"styles",T0);customElements.get(R1)||customElements.define(R1,L1);var U4=C=>C==null||C===""||Array.isArray(C)&&!C.length,g1=C=>Object.fromEntries(Object.entries(C).filter(([,H])=>!U4(H))),p1=["sensor","number","input_number"],z4={entity_id:"entity",area_id:"area"},j=(C,H)=>({name:C,selector:{ui_action:{default_action:H}},context:z4}),Y5=C=>({src:`/static/images/form/${C}.svg`,src_dark:`/static/images/form/${C}_dark.svg`}),Q4={card:"markdown_card",plain:"markdown_text_only"},C5=C=>({name:"source",required:!0,selector:{button_toggle:{options:["device","entities"].map(H=>({value:H,label:v(C,`editor.source.${H}`)}))}}}),H5=C=>({name:"appearance",required:!0,selector:{select:{mode:"box",options:c1.map(H=>({value:H,label:v(C,`editor.appearance.${H}`),image:Y5(Q4[H])}))}}}),j4={name:"generic.name",icon:"generic.icon",color:"tile.color",content:"generic.content",interactions:"generic.interactions",tap_action:"generic.tap_action",hold_action:"generic.hold_action",double_tap_action:"generic.double_tap_action",icon_tap_action:"tile.icon_tap_action",icon_hold_action:"tile.icon_hold_action",icon_double_tap_action:"tile.icon_double_tap_action"},V5=(C,H)=>{let V=j4[H];return V?C.localize(`ui.panel.lovelace.editor.card.${V}`):v(C,`editor.${H}`)};var D0=(C,H)=>{let[V,L,e]=H?["#1C1C1C","white",.24]:["white","black",.12],M=n1[C].preview.replaceAll("INK",L).replace(/opacity="([\d.]+)"/g,(r,t)=>H?`opacity="${Number(t)===.12?.24:.48}"`:r);return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="94" height="60" viewBox="0 0 94 60" fill="none"><rect width="94" height="60" rx="8" fill="${V}"/><rect x="0.5" y="0.5" width="93" height="59" rx="7.5" stroke="${L}" stroke-opacity="${e}"/>${M}</svg>`)}`},N0=C=>({src:D0(C,!1),src_dark:D0(C,!0)});var L5=C=>!C.device&&C.entities?"entities":"device",$0=C=>c2(R(C)).filter(H=>P(C,H)),I0=(C,H)=>{let V=I(C,H),L=h2(V);return{...H,source:L5(H),layout:R(H),appearance:H.appearance??"card",dial_value:H.dial_value??"goal",portions_control:J(H),displayed_elements:$0(H),...L?{entity:L,icon_entity:V.bowl??L}:{}}},q4=(C,H,V)=>{let{device:L,entities:e,goal_entity:M,...r}=H;if(V==="entities")return{...r,entities:I(C,{...r,device:L,goal_entity:M})};let t=o1(e??{}).map(a=>V1(C,a)).find(Boolean)??t1(C);if(!t)return r;let o=e?.goal;return{...r,device:t,...o&&!V1(C,o)?{goal_entity:o}:{}}},Y4=["type","layout","device","entities","goal_entity","name","icon","color","appearance"],J4=C=>({...Object.fromEntries(Y4.flatMap(H=>H in C?[[H,C[H]]]:[])),...C}),W0=(C,H,V)=>{let{source:L,displayed_elements:e,...M}=V;delete M.entity,delete M.icon_entity;let r=g1(M);r.entities&&(r.entities=g1(r.entities)),L!==L5(H)&&(r=q4(C,r,L));let t=R(r),o=$0(H);if(t===R(H))for(let a of c2(t)){let n=e.includes(a);n!==o.includes(a)&&(n===P5(t,a)?delete r[`show_${a}`]:r[`show_${a}`]=n)}return V.portions_control===J(H)?r.portions_control=H.portions_control:V.portions_control===J({...r,portions_control:void 0})&&delete r.portions_control,r.appearance==="card"&&delete r.appearance,r.dial_value==="goal"&&delete r.dial_value,t==="tile"&&!H.layout&&delete r.layout,J4(g1(r))},X4=[["status",{filter:{domain:["sensor","binary_sensor"]}}],["bowl",{filter:{domain:p1}}],["eaten",{filter:{domain:p1}}],["goal",{filter:{domain:p1}}],["progress",{filter:{domain:p1}}],["next",{filter:[{domain:"calendar"},{domain:"sensor",device_class:"timestamp"}]}],["log",{filter:{domain:"sensor"}}],["plan",{filter:{domain:"sensor"}}],["portions",{filter:{domain:["number","input_number"]}}],["feed",{filter:{domain:["button","input_button","script","scene"]}}],["problems",{multiple:!0,filter:{domain:"binary_sensor"}}]],C9={buttons:"feature_style_buttons",select:"feature_style_segments",slider:"feature_style_slider"},G0=(C,H)=>{let V=t=>v(C,t),L=R(H),e=["tile","overview","day"].includes(L),M=P(H,"goal")||L==="dial"&&H.dial_value!=="progress",r=[...P(H,"portions")?[{name:"portions_control",required:!0,selector:{select:{mode:"box",options:Z2.map(t=>({value:t,label:V(`editor.portions_control.${t}`),image:Y5(C9[t])}))}}}]:[],...P(H,"feed")?[{name:"action_name",selector:{text:{}}}]:[]];return[C5(C),L5(H)==="device"?{name:"device",selector:{device:{filter:{integration:Y}}}}:{name:"entities",type:"expandable",expanded:!0,iconPath:E2,schema:X4.map(([t,o])=>({name:t,selector:{entity:o}}))},{name:"layout",required:!0,selector:{select:{mode:"box",box_max_columns:2,options:_1.map(t=>({value:t,label:V(`editor.layout.${t}`),image:N0(t)}))}}},{name:"content",type:"expandable",flatten:!0,iconPath:D2,schema:[{name:"name",selector:{entity_name:{default_name:{type:"device"}}},context:{entity:"entity"}},{name:"displayed_elements",selector:{select:{mode:"list",multiple:!0,options:c2(L).map(t=>({value:t,label:V(`editor.element.${t}`)}))}}},...L==="dial"?[{name:"dial_value",required:!0,selector:{button_toggle:{options:u2.map(t=>({value:t,label:V(`editor.dial_value.${t}`)}))}}}]:[],...M&&L5(H)==="device"?[{name:"goal_entity",selector:{entity:{filter:{domain:p1}}}}]:[]]},{name:"style",type:"expandable",flatten:!0,iconPath:R2,schema:[{name:"",type:"grid",schema:[...P(H,"icon")?[{name:"icon",selector:{icon:{}},context:{icon_entity:"icon_entity"}}]:[],{name:"color",selector:{ui_color:{default_color:"primary"}}}]},H5(C)]},...r.length?[{name:"controls",type:"expandable",flatten:!0,iconPath:V0,schema:r}]:[],{name:"interactions",type:"expandable",flatten:!0,iconPath:_2,schema:[j("tap_action","more-info"),...e?[{name:"",type:"divider"},j("icon_tap_action","more-info")]:[],{name:"",type:"optional_actions",flatten:!0,schema:[j("hold_action","none"),...e?[j("icon_hold_action","none")]:[],j("double_tap_action","none"),...e?[j("icon_double_tap_action","none")]:[]]}]}]},U0=C=>C?.includes("entities")??!1,z0=(C,H,V)=>H?U0(V)?v(C,`editor.entities.${H}`):V5(C,H):"",H9=new Set(["goal","next","log","plan","problems"]),Q0=(C,H,V)=>U0(V)&&H9.has(H)?v(C,`editor.entities.${H}_helper`):H==="goal_entity"?v(C,"editor.goal_entity_helper"):void 0;var j0,K0,q0,O1,J5,X5,C1=class extends(q0=N,K0=[q({attribute:!1})],j0=[$()],q0){constructor(){super(...arguments);O(this,J5,x(O1,8,this)),x(O1,11,this);O(this,X5,x(O1,12,this)),x(O1,15,this);w(this,"_schema");w(this,"_label",({name:V},L,e)=>this.label(this.hass,V,e?.path));w(this,"_helper",({name:V},L)=>this.helper(this.hass,V,L?.path))}setConfig(V){this.assertConfig(V),this._config=V}render(){if(!this.hass||!this._config)return d;let V=this.toForm(this.hass,this._config);return i`
      <ha-form
        .hass=${this.hass}
        .data=${V}
        .schema=${this._getSchema(this.hass,this._config,V)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_getSchema(V,L,e){let M=JSON.stringify([V.language,...this.schemaKey(e)]);return this._schema?.key!==M&&(this._schema={key:M,value:this.schema(V,L)}),this._schema.value}_valueChanged(V){V.stopPropagation(),!(!this.hass||!this._config)&&i1(this,"config-changed",{config:this.fromForm(this.hass,this._config,V.detail.value)})}};O1=P1(q0),J5=new WeakMap,X5=new WeakMap,g(O1,4,"hass",K0,C1,J5),g(O1,4,"_config",j0,C1,X5),s1(O1,C1),w(C1,"styles",Z`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `);var C3=class extends C1{assertConfig=S2;toForm=I0;fromForm=W0;schema=G0;label=z0;helper=Q0;schemaKey({source:H,layout:V,displayed_elements:L}){return[H,V,L]}};customElements.get(e2)||customElements.define(e2,C3);var m1="xiaomi-pet-feeder-stats-card",o2=`${m1}-editor`,Y0=["eaten","goal","status","bowl","log","next","dispensed","desiccant"],H3=["icon","name","state","total","days_control","chart","goal","average","highest","lowest","bowl","last_meal","next","dispensed","desiccant"],V9=["next","dispensed","desiccant"],L9=[3,7,14,30],M5=7,e5=2,y1=30,V3=C=>!V9.includes(C),T=(C,H)=>C[`show_${H}`]??V3(H),l1=C=>C.days??M5,r5=C=>[...new Set([...L9,l1(C)])].sort((H,V)=>H-V),{eaten:e9,goal:M9,status:r9,bowl:t9,log:o9,next:i9}=T5,b1=(C,H)=>{if(!H.device)return H.entities??{};let V=F5(C,H.device,{eaten:e9,goal:M9,status:r9,bowl:t9,log:o9,next:i9,dispensed:"sensor.dispensed_today",desiccant:"sensor.desiccant"});return H.goal_entity&&(V.goal=H.goal_entity),V},z1=C=>[...Y0.flatMap(H=>C[H]??[]),...C.problems??[]],t5=C=>C.eaten??o1(C)[0]??z1(C)[0],o5=C=>{let{days:H,appearance:V,device:L,entities:e}=C;if(H!==void 0&&!(Number.isInteger(H)&&H>=e5&&H<=y1))throw new Error(`"days" must be a number from ${e5} to ${y1}`);if(V!==void 0&&!c1.includes(V))throw new Error(`"appearance" must be one of: ${c1.join(", ")}`);if(L!==void 0&&typeof L!="string")throw new Error('"device" must be the ID of a device');if(e!==void 0&&(typeof e!="object"||e===null||Array.isArray(e)))throw new Error(`"entities" must have one entity for each of: ${Y0.join(", ")}`);if(e?.problems!==void 0&&!Array.isArray(e.problems))throw new Error('"entities.problems" must be a list of binary sensors')};var a9=(C,H)=>{let[V,L,e]=C.split("-").map(Number);return new Date(Date.UTC(V,L-1,e+H)).toISOString().slice(0,10)},J0=(C,H)=>{let{year:V,month:L,day:e}=h1(C,H);return new Date(Date.UTC(V,L-1,e)).toISOString().slice(0,10)},X0={mg:.001,g:1,kg:1e3,oz:28.349523125,lb:453.59237},L3=C=>C.attributes.unit_of_measurement,A9=C=>{let H=C.attributes.days;if(!Array.isArray(H))return;let V=X0[L3(C)??"g"]??1,L=new Map;for(let e of H)e.date&&typeof e.grams=="number"&&L.set(e.date,Number((e.grams/V).toFixed(3)));return{totals:L,today:H.at(-1)?.date}},d9=async(C,H,V=new Date)=>{let L=C.config.time_zone,{entity_id:e}=H,M=L3(H),r=new Date(V.getTime()-(y1-1)*864e5),t=await C.callWS({type:"recorder/statistics_during_period",start_time:g2(r,L).toISOString(),statistic_ids:[e],period:"day",types:["change","max"],...M&&M in X0?{units:{mass:M}}:{}}),o=new Map;for(let{start:a,change:n,max:A}of t[e]??[]){let s=n??A;typeof s=="number"&&o.set(J0(new Date(a),L),s)}return o},n9=10*6e4,i5=class{loading=!1;_cloud=new Map;_statistics=new Map;_today="";_source;_key;_readAt=0;_changed;constructor(H){this._changed=H}update(H,V){this._source=V;let L=new Date;if(this._today=J0(L,H.config.time_zone),!V)return;let e=A9(V);this._cloud=e?.totals??new Map,this._today=e?.today??this._today;let M=[V.entity_id,L3(V),this._today].join();!this._key?.startsWith(`${V.entity_id},`)&&(this._statistics=new Map),!this.last(y1).every(({ago:o,value:a})=>!o||a!==void 0)&&(M===this._key&&L.getTime()-this._readAt<n9||(this._key=M,this._readAt=L.getTime(),this.loading=this._statistics.size===0,d9(H,V,L).then(o=>this._settle(M,o),()=>this._settle(M,this._statistics))))}last(H){return Array.from({length:H},(V,L)=>{let e=H-1-L,M=a9(this._today,-e);if(!e&&y(this._source)){let r=Number(this._source.state);return{date:M,ago:e,value:isNaN(r)?void 0:r}}return{date:M,ago:e,value:this._cloud.get(M)??this._statistics.get(M)}})}_settle(H,V){this._key===H&&(this._statistics=V,this.loading=!1,this._changed())}},p9=C=>Number(C.toFixed(C<10?2:0)),C7=C=>{let H=C.filter(e=>e.value!==void 0),V=H.filter(({ago:e})=>e),L=(e,M)=>e.reduce((r,t)=>!r||(t.value-r.value)*M>=0?t:r,void 0);return{average:V.length?p9(V.reduce((e,{value:M})=>e+M,0)/V.length):void 0,days:V.length,highest:L(H,1),lowest:L(V,-1)}};var h=({hass:C},H,V)=>v(C,H,V),A5=(C,H,V)=>{let L=C.formatEntityStateToParts(H,String(V)),e=M=>L.filter(r=>r.type===M).map(r=>r.value).join("");return{value:e("value"),unit:e("unit")}},i2=(C,H,V)=>C.formatEntityState(H,String(V)),H7=(C,H)=>C.charAt(0).toLocaleUpperCase(H)+C.slice(1),Q1=({locale:{language:C}},H)=>{if(H>2)return;let V=new Intl.RelativeTimeFormat(C,{numeric:"auto"}).format(-H,"day");return/\p{N}/u.test(V)?void 0:H7(V,C)},a2=({locale:{language:C}},H,V)=>H7(new Intl.DateTimeFormat(C,{...V,timeZone:"UTC"}).format(new Date(`${H}T00:00:00Z`)),C),a5=(C,{ago:H,date:V})=>Q1(C,H)??a2(C,V,{weekday:"long",day:"numeric",month:"long"}),V7=({hass:C,feeder:H},V)=>{let L=V.ago?a5(C,V):v(C,"stats.so_far",{day:a5(C,V)}),e=V.value===void 0?v(C,"stats.no_data"):i2(C,H.main,V.value);return`${L}: ${e}`};var m9=3,L7=7,e7=14,l9=C=>T(C.config,"goal")?M2(p(C.hass,C.entities.goal)):void 0,M7=({days:C,selected:H,select:V},L)=>e=>{let M=C.indexOf(H),r=L?"ArrowDown":"ArrowLeft",t=L?"ArrowUp":"ArrowRight",o=e.key===r?M-1:e.key===t?M+1:e.key==="Home"?L?C.length-1:0:e.key==="End"?L?0:C.length-1:void 0;if(o===void 0)return;e.preventDefault();let a=C[o];a&&(V(a.date),e.currentTarget.querySelector(`[data-date="${a.date}"]`)?.focus())},s9=({selected:C,loading:H},V)=>U({day:!0,today:!V.ago,selected:V===C,"no-data":V.value===void 0&&!H}),r7=(C,H,V)=>{let{selected:L,select:e}=C,M=V7(C,H);return i`
    <button
      type="button"
      class=${s9(C,H)}
      data-date=${H.date}
      title=${M}
      aria-label=${M}
      aria-pressed=${H===L?"true":"false"}
      tabindex=${H===L?0:-1}
      @click=${r=>{r.stopPropagation(),e(H.date)}}
    >
      ${V}
    </button>
  `},x9=(C,H,V)=>{let{hass:L,feeder:e,days:M}=C;return i`
    <div
      class="chart days-rows"
      role="group"
      aria-label=${h(C,"stats.chart")}
      @keydown=${M7(C,!0)}
    >
      ${[...M].reverse().map(r=>{let t=Q1(L,r.ago),o=a2(L,r.date,{weekday:"short",day:"numeric"});return r7(C,r,i`
            <span class="label">
              ${t??o}
              ${r.ago?t?i`<small>${o}</small>`:d:i`<small>${h(C,"stats.so_far_short")}</small>`}
            </span>
            <span class="track">
              <span class="bar" style=${`--size:${H(r.value)}`}></span>
              ${V?i`<span
                      class="goal-line"
                      style=${`--goal:${H(V)}`}
                    ></span>`:d}
            </span>
            <span class="value">
              ${r.value===void 0?z:i2(L,e.main,r.value)}
            </span>
          `)})}
    </div>
  `},v9=({hass:C,days:H,selected:V,width:L},{ago:e,date:M})=>{let r=H.length;if(r>e7)return e%(L==="tiny"?14:7)?"":e?a2(C,M,{day:"numeric",month:"short"}):Q1(C,0);let t=L==="tiny";return r<=L7?e||t?a2(C,M,{weekday:t?"narrow":"short"}):Q1(C,0):e?t||e%2&&M!==V.date?"":String(+M.slice(8)):Q1(C,0)},Z9=(C,H,V)=>{let{hass:L,feeder:e,days:M,selected:r}=C,t=M.length<=L7;return i`
    <div
      class=${U({chart:!0,"days-columns":!0,labeled:t,many:M.length>e7})}
      role="group"
      aria-label=${h(C,"stats.chart")}
      @keydown=${M7(C,!1)}
    >
      <div class="plot">
        <div class="bars">
          ${M.map(o=>r7(C,o,i`
                <span
                  class="bar"
                  style=${`--size:${H(o.value)}`}
                ></span>
                ${t&&o.value!==void 0?i`<span
                        class="amount"
                        style=${`--size:${H(o.value)};--goal:${H(V)}`}
                        >${A5(L,e.main,o.value).value}</span
                      >`:d}
              `))}
          ${V?i`<div
                  class="goal-line"
                  style=${`--goal:${H(V)}`}
                ></div>`:d}
        </div>
      </div>
      <div class="axis" aria-hidden="true">
        ${M.map(o=>i`
            <span class=${o===r?"selected":""}
              >${v9(C,o)}</span
            >
          `)}
      </div>
    </div>
  `},t7=C=>{let{host:H,hass:V,entities:L,days:e}=C,M=l9(C),r=Math.max(M??0,...e.map(({value:a})=>a??0))||1,t=(a=0)=>`${Math.min(100,Math.max(0,a/r*100))}%`,o=p(V,L.goal);return i`
    ${e.length<=m9?x9(C,t,M):Z9(C,t,M)}
    ${M&&o?i`
            <button
              type="button"
              class="goal-key"
              @click=${a=>{a.stopPropagation(),E1(H,o.entity_id)}}
            >
              <span class="dash"></span>
              ${h(C,"label.goal")}:
              ${V.formatEntityState(o)}
            </button>
          `:d}
  `},o7=Z`
  @layer feeder {
    .chart {
      flex: 1 1 150px;
      min-height: 90px;
      margin: 0 4px;
      display: flex;
      flex-direction: column;
    }
    .day {
      position: relative;
      padding: 0;
    }
    .day::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: var(--primary-text-color);
      opacity: 0;
      transition: opacity 180ms ease-in-out;
    }
    .day.selected:not(.today)::before {
      opacity: 0.05;
    }
    @media (hover: hover) {
      .day:hover::before {
        opacity: 0.05;
      }
    }
    .bar {
      position: relative;
      background: var(--feeder-bar-color, var(--tile-color));
    }
    /* The day isn't over: the bar is an outline that is still filling. */
    .today .bar {
      background: color-mix(
        in srgb,
        var(--feeder-today-color, var(--feeder-bar-color, var(--tile-color)))
          35%,
        transparent
      );
      box-shadow: inset 0 0 0 1.5px
        var(--feeder-today-color, var(--feeder-bar-color, var(--tile-color)));
    }
    /* Unknown isn't zero. */
    .no-data .bar {
      background: repeating-linear-gradient(
        135deg,
        var(--divider-color) 0 1.5px,
        transparent 1.5px 6px
      );
      box-shadow: none;
    }

    .plot {
      flex: 1;
      min-height: 0;
      display: flex;
    }
    .labeled .plot {
      padding-top: 20px;
    }
    .bars {
      flex: 1;
      position: relative;
      display: flex;
      border-bottom: 1px solid var(--divider-color);
    }
    .days-columns .day {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      border-radius: 4px 4px 0 0;
    }
    .days-columns .bar {
      width: calc(100% - 2px);
      max-width: var(--feeder-bar-width, 24px);
      height: var(--size);
      min-height: 2px;
      border-radius: 4px 4px 0 0;
      transition: height 300ms ease-in-out;
    }
    .days-columns .no-data .bar {
      height: 100%;
      border-radius: 0;
    }
    .amount {
      /* Above its bar, or above the line of the goal if that would cross it. */
      --to-goal: calc(var(--goal) - var(--size));
      position: absolute;
      bottom: calc(
        var(--size) + 2px +
          min(
            max(var(--to-goal), 0px),
            max(0px, (18px - var(--to-goal)) * 1000)
          )
      );
      left: 50%;
      transform: translateX(-50%);
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
      transition: bottom 300ms ease-in-out;
    }
    .axis {
      flex: none;
      display: flex;
      height: 20px;
      font-size: var(--ha-font-size-s);
      line-height: 20px;
      color: var(--secondary-text-color);
    }
    .axis span {
      flex: 1 1 0;
      min-width: 0;
      display: flex;
      justify-content: center;
      white-space: nowrap;
    }
    .many .axis span:last-child {
      justify-content: flex-end;
    }
    .axis .selected {
      color: var(--primary-text-color);
      font-weight: var(--ha-font-weight-medium);
    }
    /* The days go from left to right in every language. */
    .days-columns {
      direction: ltr;
    }

    .goal-line {
      position: absolute;
      pointer-events: none;
      border: 0 dashed
        var(--feeder-goal-line-color, var(--secondary-text-color));
    }
    .bars > .goal-line {
      inset-inline: 0;
      bottom: var(--goal);
      border-top-width: 1.5px;
    }
    .track > .goal-line {
      inset-block: -5px;
      inset-inline-start: var(--goal);
      border-inline-start-width: 1.5px;
    }
    .goal-key {
      flex: none;
      align-self: flex-start;
      display: flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      margin-top: -4px;
      padding: 0 4px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--secondary-text-color);
    }
    .dash {
      flex: none;
      width: 16px;
      border-top: 1.5px dashed
        var(--feeder-goal-line-color, var(--secondary-text-color));
    }

    .days-rows {
      display: grid;
      grid-template-columns: auto 1fr auto;
      grid-auto-rows: minmax(28px, 64px);
      align-content: center;
      column-gap: 12px;
    }
    .days-rows .day {
      display: grid;
      grid-template-columns: subgrid;
      grid-column: 1 / -1;
      align-items: center;
      margin: 0 -4px;
      padding: 0 4px;
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      text-align: start;
    }
    .days-rows small {
      margin-inline-start: 4px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .days-rows .value {
      text-align: end;
      white-space: nowrap;
    }
    .track {
      position: relative;
      height: 12px;
      border-radius: 4px;
      background: color-mix(
        in srgb,
        var(--feeder-bar-color, var(--tile-color)) 12%,
        transparent
      );
    }
    .track .bar {
      display: block;
      width: var(--size);
      height: 100%;
      border-start-end-radius: 4px;
      border-end-end-radius: 4px;
      transition: width 300ms ease-in-out;
    }
    .days-rows .no-data .bar {
      width: 100%;
    }
    @container (max-width: 240px) {
      .days-rows small {
        display: none;
      }
      .days-rows {
        column-gap: 8px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .bar,
      .amount,
      .day::before {
        transition: none;
      }
    }
  }
`;var e1=({config:C},H)=>T(C,H),u9=C=>{let{hass:H,config:V,feeder:L,entities:e}=C,{alert:M}=L,r=p(H,e.bowl)??L.main;return q2(e1(C,"name")?L.name:void 0,e1(C,"icon")?i`
          <ha-state-icon
            class="icon"
            .icon=${M?void 0:V.icon}
            .stateObj=${M?.stateObj??r}
          ></ha-state-icon>
        `:void 0)},c9=C=>{if(!e1(C,"total"))return d;let{hass:H,feeder:V,selected:L,loading:e,width:M}=C,r=a5(H,L),t=L.ago||M==="tiny"?r:h(C,"stats.so_far",{day:r}),{value:o,unit:a}=L.value===void 0?{value:z,unit:e?"":h(C,"stats.no_data")}:A5(H,V.main,L.value);return i`
    <div class="reading" aria-live="polite">
      ${o}
      <span class="unit">${[a,t].filter(Boolean).join(" \xB7 ")}</span>
    </div>
  `},S9=C=>{if(!e1(C,"days_control"))return d;let{config:H,days:V,setDays:L,width:e}=C;return i`
    <ha-control-select
      class="days-control"
      .label=${h(C,"editor.days")}
      .value=${String(V.length)}
      .options=${r5(H).map(M=>({value:String(M),label:e==="wide"?h(C,"stats.days",{days:M}):String(M),ariaLabel:h(C,"stats.days",{days:M})}))}
      @value-changed=${M=>{M.stopPropagation();let r=Number(M.detail.value);r&&L(r)}}
    ></ha-control-select>
  `},h9=C=>{let{hass:H,feeder:V,select:L,width:e}=C,{average:M,days:r,highest:t,lowest:o}=C7(C.days),a=[];e1(C,"average")&&a.push({name:"average",label:r>1&&e!=="tiny"?h(C,"stats.average_of",{days:r}):h(C,"stats.average"),value:M});for(let[n,A]of[["highest",t],["lowest",o]]){if(!e1(C,n))continue;let s=h(C,`stats.${n}`);a.push({name:n,label:s,value:A?.value,day:A})}return a.length?i`
    <div class="metrics">
      ${a.map(({name:n,label:A,value:s,day:l})=>{let f=i`
          <span class="value">
            ${s===void 0?z:i2(H,V.main,s)}
          </span>
          <span class="label" title=${A}>${A}</span>
        `;return l?i`
              <button
                type="button"
                class="metric ${n}"
                @click=${k1=>{k1.stopPropagation(),L(l.date)}}
              >
                ${f}
                <ha-ripple></ha-ripple>
              </button>
            `:i`<div class="metric ${n}">${f}</div>`})}
    </div>
  `:d},f9=({hass:C,width:H},V)=>{let L=V.attributes.records;if(!Array.isArray(L))return;let e=L.filter(({type:t,time:o})=>t==="meal"&&o).map(({time:t,grams:o})=>({time:new Date(t),grams:o})).sort((t,o)=>o.time.getTime()-t.time.getTime());if(!e.length)return h({hass:C},"card.no_records");let[{time:M,grams:r}]=e;return[S1(C,M),H!=="tiny"&&r&&`${r} g`].filter(Boolean).join(" \xB7 ")},g9=C=>{let{hass:H,feeder:V,entities:L}=C,{alert:e,notice:M}=V,r=[],t=(o,a,n,A=l=>y(l)?H.formatEntityState(l):z,s)=>{let l=p(H,n);if(!l||!e1(C,o))return;let f=A(l);f&&r.push({stateObj:l,label:a,text:f,icon:s})};return M&&e1(C,"state")&&r.push({stateObj:e?.stateObj??p(H,L.status)??V.main,label:h(C,"label.state"),text:M,alert:!!e}),t("bowl",h(C,"label.bowl"),L.bowl),t("last_meal",h(C,"stats.last_meal"),L.log,o=>f9(C,o),"mdi:paw"),t("next",h(C,"label.next"),L.next,o=>E5(H,o)),t("dispensed",h(C,"stats.dispensed"),L.dispensed),t("desiccant",h(C,"stats.desiccant"),L.desiccant),r},i7=C=>{let H=g9(C),V=h9(C),L=e1(C,"chart")?t7(C):d,e=H.length>0||V!==d;return i`
    ${W1(C)}
    <div class="content">
      ${u9(C)}
      <div class=${U({body:!0,split:e&&L!==d})}>
        <div class="main">
          ${c9(C)} ${S9(C)} ${L}
        </div>
        ${e?i`<div class="side">
                ${V} ${Y2(C,H)}
              </div>`:d}
      </div>
    </div>
  `},a7=[o7,Z`
    @layer feeder {
      .content {
        flex: 1;
        min-height: 0;
        padding: 12px;
        justify-content: flex-start;
      }
      /* What is around it, like a popup, already has a margin. */
      ha-card.plain .content {
        padding-block: 0;
      }
      .body,
      .main,
      .side {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }
      .body,
      .main {
        flex: 1;
        min-height: 0;
      }
      .side {
        flex: none;
      }
      .main:not(:has(*)) {
        display: none;
      }
      .days-control {
        flex: none;
        pointer-events: auto;
        --control-select-color: var(--feature-color);
        --control-select-padding: 0;
        --control-select-thickness: var(--feature-height);
        --control-select-border-radius: var(--feature-border-radius);
        --control-select-button-border-radius: var(--feature-border-radius);
      }
      .row .value {
        text-align: end;
      }
      div.metric {
        pointer-events: none;
      }
      /* It says how many days are in it. */
      .metric.average {
        flex-grow: 1.6;
      }
      @container (max-width: 240px) {
        .metric.average {
          flex-grow: 0;
        }
        .row {
          gap: 8px;
        }
        .row ha-state-icon,
        .row.alert .label {
          display: none;
        }
        .row.alert ha-state-icon {
          display: initial;
        }
      }

      /* A graph as high as a phone says nothing more: the room goes below. */
      .tall .main {
        flex: 0 1 auto;
      }
      .tall .chart {
        flex-basis: min(320px, 40vh);
      }
      .tall .body {
        gap: 20px;
      }
      .tall .rows {
        gap: 0;
      }
      .tall .row {
        min-height: 48px;
      }

      /* Side by side when it is wide, as in a full width section. */
      @container (min-width: 640px) {
        .body.split {
          flex-direction: row;
          gap: 32px;
        }
        .body.split .main {
          flex: 1 1 0;
        }
        .body.split .side {
          flex: 0 0 clamp(240px, 34%, 340px);
          justify-content: center;
          gap: 20px;
        }
      }
    }
  `];var O9=150,y9=90,b9=24,k9=44,w9=24,P9=7,A7=C=>{let H=(...r)=>r.filter(t=>T(C,t)).length,V=C.grid_options?.columns,L=typeof V=="number"&&V<P9,e=H("average","highest","lowest"),M=r=>(H("icon","name")?Q2:12)+(H("total")?j2:0)+W([...H("days_control")?[42]:[],...H("chart")?[r+(H("goal")?b9:0)]:[],...e?[L?e*w9-4:k9]:[],...new Array(H("bowl","last_meal","next","dispensed","desiccant")).fill(K2)])+12;return{rows:U1(M(O9)),minRows:U1(M(y9))}},e3=C=>{let{rows:H,minRows:V}=A7(C);return{columns:12,min_columns:6,rows:H,min_rows:V}},d7=(C,H)=>H>=r2(A7(C).rows+1);var T9=C=>C>=300||!C?"wide":C>240?"narrow":"tiny",n7,p7,m7,l7,s7,x7,v7,Z7,u7,S,M3,r3,t3,o3,i3,a3,A3,d3,D=class extends(u7=N,Z7=[q({attribute:!1})],v7=[q({attribute:!1})],x7=[$()],s7=[$()],l7=[$()],m7=[$()],p7=[$()],n7=[$()],u7){constructor(){super(...arguments);O(this,M3,x(S,8,this)),x(S,11,this);O(this,r3,x(S,12,this)),x(S,15,this);O(this,t3,x(S,16,this)),x(S,19,this);O(this,o3,x(S,20,this,0)),x(S,23,this);O(this,i3,x(S,24,this)),x(S,27,this);O(this,a3,x(S,28,this)),x(S,31,this);O(this,A3,x(S,32,this,"wide")),x(S,35,this);O(this,d3,x(S,36,this,!1)),x(S,39,this);w(this,"_reader",new i5(()=>{this._revision+=1}));w(this,"_resize",new ResizeObserver(()=>this._measure()))}static async getConfigElement(){return await B2(),document.createElement(o2)}static getStubConfig(V){let L=t1(V);return L?{device:L}:{entities:{}}}get _fixedHeight(){return this.layout==="grid"&&this._config?.grid_options?.rows!=="auto"}connectedCallback(){super.connectedCallback(),this._resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}setConfig(V){if(!V)throw new Error("Invalid configuration");o5(V),this._config&&l1(this._config)!==l1(V)&&(this._days=void 0,this._date=void 0),this._config=V}getCardSize(){return this._config?Number(e3(this._config).rows):6}getGridOptions(){return this._config?e3(this._config):{}}shouldUpdate(V){if(V.size>1||!V.has("hass"))return!0;let L=V.get("hass"),{hass:e,_config:M}=this;return!L||!e||!M?!0:T2(L,e,z1(b1(e,M)))}willUpdate(V){let{hass:L,_config:e}=this;!L||!e||(this._reader.update(L,p(L,b1(L,e).eaten)),(V.has("layout")||V.has("_config"))&&this._measure())}render(){let{hass:V,_config:L}=this;if(!V||!L)return d;let e=b1(V,L),M=b2(V,L,e,t5(e));if(!M){let A=z1(e);return i`
        <hui-warning>${F2(V,L.device,A)}</hui-warning>
      `}let{alert:r,unavailable:t}=M,o=this._reader.last(T(L,"days_control")&&this._days||l1(L)),a=o.find(({date:A})=>A===this._date)??o[o.length-1],n=L.color&&f2(L.color);return i`
      <ha-card
        role="group"
        aria-label=${M.name}
        class=${U({stats:!0,plain:L.appearance==="plain","fixed-height":this._fixedHeight,tall:this._tall,alert:!!r,error:r?.severity==="error",unavailable:t})}
        style=${n?`--feeder-color:${n}`:""}
      >
        ${i7({host:this,hass:V,config:L,feeder:M,entities:e,days:o,loading:this._reader.loading,selected:a,select:A=>{this._date=A===o.at(-1)?.date?void 0:A},setDays:A=>{this._days=A},width:this._width})}
      </ha-card>
    `}_measure(){let{clientWidth:V,clientHeight:L,_config:e}=this;this._width=T9(V),this._tall=this._fixedHeight&&e!==void 0&&d7(e,L)}};S=P1(u7),M3=new WeakMap,r3=new WeakMap,t3=new WeakMap,o3=new WeakMap,i3=new WeakMap,a3=new WeakMap,A3=new WeakMap,d3=new WeakMap,g(S,4,"hass",Z7,D,M3),g(S,4,"layout",v7,D,r3),g(S,4,"_config",x7,D,t3),g(S,4,"_revision",s7,D,o3),g(S,4,"_days",l7,D,i3),g(S,4,"_date",m7,D,a3),g(S,4,"_width",p7,D,A3),g(S,4,"_tall",n7,D,d3),s1(S,D),w(D,"styles",[X2,I2,U2,J2,...a7]);customElements.get(m1)||customElements.define(m1,D);var d5=C=>!C.device&&C.entities?"entities":"device",c7=H3.filter(C=>C!=="days_control"),B9=C=>c7.filter(H=>T(C,H)),S7=(C,H)=>{let V=b1(C,H),L=t5(V),e=l1(H),M=T(H,"days_control");return{...H,source:d5(H),days:M?String(e):e,days_control:M,appearance:H.appearance??"card",displayed_elements:B9(H),...L?{entity:L,icon_entity:V.bowl??L}:{}}},F9=(C,H,V)=>{let{device:L,entities:e,goal_entity:M,...r}=H;if(V==="entities")return{...r,entities:b1(C,{...r,device:L,goal_entity:M})};let t=z1(e??{}).map(a=>V1(C,a)).find(Boolean)??t1(C);if(!t)return r;let o=e?.goal;return{...r,device:t,...o&&!V1(C,o)?{goal_entity:o}:{}}},_9=["type","device","entities","goal_entity","days","name","icon","color","appearance"],R9=C=>({...Object.fromEntries(_9.flatMap(H=>H in C?[[H,C[H]]]:[])),...C}),h7=(C,H,V)=>{let{source:L,displayed_elements:e,days:M,days_control:r,...t}=V;delete t.entity,delete t.icon_entity;let o=g1(t);o.entities&&(o.entities=g1(o.entities)),L!==d5(H)&&(o=F9(C,o,L));let a=Number(M)||M5;a===l1(H)?H.days!==void 0&&(o.days=H.days):a!==M5&&(o.days=a);for(let n of H3){let A=n==="days_control"?r:e.includes(n);A!==T(H,n)&&(A===V3(n)?delete o[`show_${n}`]:o[`show_${n}`]=A)}return o.appearance==="card"&&delete o.appearance,R9(o)},A2={filter:{domain:p1}},E9=[["eaten",A2],["goal",A2],["status",{filter:{domain:["sensor","binary_sensor"]}}],["bowl",A2],["log",{filter:{domain:"sensor"}}],["next",{filter:[{domain:"calendar"},{domain:"sensor",device_class:"timestamp"}]}],["dispensed",A2],["desiccant",{filter:{domain:"sensor"}}],["problems",{multiple:!0,filter:{domain:"binary_sensor"}}]],D9=(C,H)=>v(C,`editor.element.${H}`),f7=(C,H)=>[C5(C),d5(H)==="device"?{name:"device",selector:{device:{filter:{integration:Y}}}}:{name:"entities",type:"expandable",expanded:!0,iconPath:E2,schema:E9.map(([V,L])=>({name:V,selector:{entity:L}}))},{name:"days",required:!0,selector:T(H,"days_control")?{button_toggle:{options:r5(H).map(V=>({value:String(V),label:v(C,"stats.days",{days:V})}))}}:{number:{min:e5,max:y1,step:1,mode:"slider"}}},{name:"days_control",selector:{boolean:{}}},{name:"content",type:"expandable",flatten:!0,iconPath:D2,schema:[{name:"name",selector:{entity_name:{default_name:{type:"device"}}},context:{entity:"entity"}},{name:"displayed_elements",selector:{select:{mode:"list",multiple:!0,options:c7.map(V=>({value:V,label:D9(C,V)}))}}},...T(H,"goal")&&d5(H)==="device"?[{name:"goal_entity",selector:{entity:A2}}]:[]]},{name:"style",type:"expandable",flatten:!0,iconPath:R2,schema:[{name:"",type:"grid",schema:[...T(H,"icon")?[{name:"icon",selector:{icon:{}},context:{icon_entity:"icon_entity"}}]:[],{name:"color",selector:{ui_color:{default_color:"primary"}}}]},H5(C)]},{name:"interactions",type:"expandable",flatten:!0,iconPath:_2,schema:[j("tap_action","more-info"),{name:"",type:"optional_actions",flatten:!0,schema:[j("hold_action","none"),j("double_tap_action","none")]}]}],g7=C=>C?.includes("entities")??!1,O7=(C,H,V)=>H?g7(V)?v(C,`editor.entities.${H}`):V5(C,H):"",N9={"entities.eaten":"editor.entities.eaten_helper","entities.goal":"editor.entities.goal_helper","entities.log":"editor.entities.log_stats_helper","entities.next":"editor.entities.next_helper","entities.problems":"editor.entities.problems_helper",goal_entity:"editor.goal_entity_helper",days_control:"editor.days_control_helper"},y7=(C,H,V)=>{let L=N9[g7(V)?`entities.${H}`:H];return L&&v(C,L)};var n3=class extends C1{assertConfig=o5;toForm=S7;fromForm=h7;schema=f7;label=O7;helper=y7;schemaKey(H){let{source:V,displayed_elements:L,days_control:e,days:M}=H;return[V,L,e?M:"fixed"]}};customElements.get(o2)||customElements.define(o2,n3);var n5=R1;window.customCards=window.customCards??[];window.customCards.some(C=>C.type===n5)||window.customCards.push({type:n5,get name(){return v(void 0,"card.name")},get description(){return v(void 0,"card.description")},preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/blob/main/docs/card.md",getEntitySuggestion:(C,H)=>{let V=V1(C,H);return V?_1.map(L=>({label:v(C,`editor.layout.${L}`),config:{type:`custom:${n5}`,layout:L,device:V}})):null}});window.customCards.some(C=>C.type===m1)||window.customCards.push({type:m1,get name(){return v(void 0,"stats.card_name")},get description(){return v(void 0,"stats.card_description")},preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/blob/main/docs/stats-card.md",getEntitySuggestion:(C,H)=>{let V=V1(C,H);return V?{label:v(C,"stats.card_name"),config:{type:`custom:${m1}`,device:V}}:null}});window.loadCardHelpers?.();console.info(`%c ${n5} %c 0.0.13 `,"color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");
