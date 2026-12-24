var l3=Object.create;var q1=Object.defineProperty;var v3=Object.getOwnPropertyDescriptor;var T2=(L,C)=>(C=Symbol[L])?C:Symbol.for("Symbol."+L),K=L=>{throw TypeError(L)};var F2=(L,C,H)=>C in L?q1(L,C,{enumerable:!0,configurable:!0,writable:!0,value:H}):L[C]=H;var w2=(L,C)=>q1(L,"name",{value:C,configurable:!0});var g1=L=>[,,,l3(L?.[T2("metadata")]??null)],_2=["class","method","getter","setter","accessor","field","value","get","set"],M1=L=>L!==void 0&&typeof L!="function"?K("Function expected"):L,x3=(L,C,H,V,M)=>({kind:_2[L],name:C,metadata:V,addInitializer:e=>H._?K("Already initialized"):M.push(M1(e||null))}),e1=(L,C)=>F2(C,T2("metadata"),L[3]),Z=(L,C,H,V)=>{for(var M=0,e=L[C>>1],r=e&&e.length;M<r;M++)C&1?e[M].call(H):V=e[M].call(H,V);return V},w=(L,C,H,V,M,e)=>{var r,t,i,a,A,o=C&7,m=!!(C&8),p=!!(C&16),k=o>3?L.length+1:o?m?1:2:0,L1=_2[o+5],Q1=o>3&&(L[k-1]=[]),O1=L[k]||(L[k]=[]),O=o&&(!p&&!m&&(M=M.prototype),o<5&&(o>3||!p)&&v3(o<4?M:{get[H](){return P2(this,e)},set[H](S){return B2(this,e,S)}},H));o?p&&o<4&&w2(e,(o>2?"set ":o>1?"get ":"")+H):w2(M,H);for(var K1=V.length-1;K1>=0;K1--)a=x3(o,H,i={},L[3],O1),o&&(a.static=m,a.private=p,A=a.access={has:p?S=>Z3(M,S):S=>H in S},o^3&&(A.get=p?S=>(o^1?P2:s3)(S,M,o^4?e:O.get):S=>S[H]),o>2&&(A.set=p?(S,j1)=>B2(S,M,j1,o^4?e:O.set):(S,j1)=>S[H]=j1)),t=(0,V[K1])(o?o<4?p?e:O[L1]:o>4?void 0:{get:O.get,set:O.set}:M,a),i._=1,o^4||t===void 0?M1(t)&&(o>4?Q1.unshift(t):o?p?e=t:O[L1]=t:M=t):typeof t!="object"||t===null?K("Object expected"):(M1(r=t.get)&&(O.get=r),M1(r=t.set)&&(O.set=r),M1(r=t.init)&&Q1.unshift(r));return o||e1(L,M),O&&q1(M,H,O),p?o^4?e:O:M},c=(L,C,H)=>F2(L,typeof C!="symbol"?C+"":C,H),Y1=(L,C,H)=>C.has(L)||K("Cannot "+H),Z3=(L,C)=>Object(C)!==C?K('Cannot use the "in" operator on this value'):L.has(C),P2=(L,C,H)=>(Y1(L,C,"read from private field"),H?H.call(L):C.get(L)),P=(L,C,H)=>C.has(L)?K("Cannot add the same private member more than once"):C instanceof WeakSet?C.add(L):C.set(L,H),B2=(L,C,H,V)=>(Y1(L,C,"write to private field"),V?V.call(L,H):C.set(L,H),H),s3=(L,C,H)=>(Y1(L,C,"access private method"),H);var R2="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var E2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var D2="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var N2="M10 3H14V14H10V3M10 21V17H14V21H10Z";var $2="M15 5H18L16.5 7L15 5M5 2H19C20.11 2 21 2.9 21 4V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V4C3 2.9 3.9 2 5 2M5 4V8H19V4H5M5 20H19V10H5V20M7 12H17V14H7V12M7 16H17V18H7V16Z";var W2="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";var I2="M19,13H5V11H19V13Z";var U2="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M7,13H17V11H7";var G2="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var z2="M8.35,3C9.53,2.83 10.78,4.12 11.14,5.9C11.5,7.67 10.85,9.25 9.67,9.43C8.5,9.61 7.24,8.32 6.87,6.54C6.5,4.77 7.17,3.19 8.35,3M15.5,3C16.69,3.19 17.35,4.77 17,6.54C16.62,8.32 15.37,9.61 14.19,9.43C13,9.25 12.35,7.67 12.72,5.9C13.08,4.12 14.33,2.83 15.5,3M3,7.6C4.14,7.11 5.69,8 6.5,9.55C7.26,11.13 7,12.79 5.87,13.28C4.74,13.77 3.2,12.89 2.41,11.32C1.62,9.75 1.9,8.08 3,7.6M21,7.6C22.1,8.08 22.38,9.75 21.59,11.32C20.8,12.89 19.26,13.77 18.13,13.28C17,12.79 16.74,11.13 17.5,9.55C18.31,8 19.86,7.11 21,7.6M19.33,18.38C19.37,19.32 18.65,20.36 17.79,20.75C16,21.57 13.88,19.87 11.89,19.87C9.9,19.87 7.76,21.64 6,20.75C5,20.26 4.31,18.96 4.44,17.88C4.62,16.39 6.41,15.59 7.47,14.5C8.88,13.09 9.88,10.44 11.89,10.44C13.89,10.44 14.95,13.05 16.3,14.5C17.41,15.72 19.26,16.75 19.33,18.38Z";var Q2="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var K2="M11,13.5V21.5H3V13.5H11M12,2L17.5,11H6.5L12,2M17.5,13C20,13 22,15 22,17.5C22,20 20,22 17.5,22C15,22 13,20 13,17.5C13,15 15,13 17.5,13Z";var j2="M4,9H20V11H4V9M4,13H14V15H4V13Z";var q2="M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 15L17.55 9.54L16.13 8.13L13 11.25V2H11V11.25L7.88 8.13L6.46 9.55L12 15Z";var f1=globalThis,y1=f1.ShadowRoot&&(f1.ShadyCSS===void 0||f1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,J1=Symbol(),Y2=new WeakMap,r1=class{constructor(C,H,V){if(this._$cssResult$=!0,V!==J1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=H}get styleSheet(){let C=this.o,H=this.t;if(y1&&C===void 0){let V=H!==void 0&&H.length===1;V&&(C=Y2.get(H)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),V&&Y2.set(H,C))}return C}toString(){return this.cssText}},J2=L=>new r1(typeof L=="string"?L:L+"",void 0,J1),t1=(L,...C)=>{let H=L.length===1?L[0]:C.reduce((V,M,e)=>V+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+L[e+1],L[0]);return new r1(H,L,J1)},X2=(L,C)=>{if(y1)L.adoptedStyleSheets=C.map(H=>H instanceof CSSStyleSheet?H:H.styleSheet);else for(let H of C){let V=document.createElement("style"),M=f1.litNonce;M!==void 0&&V.setAttribute("nonce",M),V.textContent=H.cssText,L.appendChild(V)}},X1=y1?L=>L:L=>L instanceof CSSStyleSheet?(C=>{let H="";for(let V of C.cssRules)H+=V.cssText;return J2(H)})(L):L;var{is:u3,defineProperty:S3,getOwnPropertyDescriptor:c3,getOwnPropertyNames:h3,getOwnPropertySymbols:O3,getPrototypeOf:g3}=Object,b1=globalThis,C5=b1.trustedTypes,f3=C5?C5.emptyScript:"",y3=b1.reactiveElementPolyfillSupport,i1=(L,C)=>L,o1={toAttribute(L,C){switch(C){case Boolean:L=L?f3:null;break;case Object:case Array:L=L==null?L:JSON.stringify(L)}return L},fromAttribute(L,C){let H=L;switch(C){case Boolean:H=L!==null;break;case Number:H=L===null?null:Number(L);break;case Object:case Array:try{H=JSON.parse(L)}catch{H=null}}return H}},k1=(L,C)=>!u3(L,C),H5={attribute:!0,type:String,converter:o1,reflect:!1,useDefault:!1,hasChanged:k1};Symbol.metadata??=Symbol("metadata"),b1.litPropertyMetadata??=new WeakMap;var T=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,H=H5){if(H.state&&(H.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((H=Object.create(H)).wrapped=!0),this.elementProperties.set(C,H),!H.noAccessor){let V=Symbol(),M=this.getPropertyDescriptor(C,V,H);M!==void 0&&S3(this.prototype,C,M)}}static getPropertyDescriptor(C,H,V){let{get:M,set:e}=c3(this.prototype,C)??{get(){return this[H]},set(r){this[H]=r}};return{get:M,set(r){let t=M?.call(this);e?.call(this,r),this.requestUpdate(C,t,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??H5}static _$Ei(){if(this.hasOwnProperty(i1("elementProperties")))return;let C=g3(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(i1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(i1("properties"))){let H=this.properties,V=[...h3(H),...O3(H)];for(let M of V)this.createProperty(M,H[M])}let C=this[Symbol.metadata];if(C!==null){let H=litPropertyMetadata.get(C);if(H!==void 0)for(let[V,M]of H)this.elementProperties.set(V,M)}this._$Eh=new Map;for(let[H,V]of this.elementProperties){let M=this._$Eu(H,V);M!==void 0&&this._$Eh.set(M,H)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let H=[];if(Array.isArray(C)){let V=new Set(C.flat(1/0).reverse());for(let M of V)H.unshift(X1(M))}else C!==void 0&&H.push(X1(C));return H}static _$Eu(C,H){let V=H.attribute;return V===!1?void 0:typeof V=="string"?V:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,H=this.constructor.elementProperties;for(let V of H.keys())this.hasOwnProperty(V)&&(C.set(V,this[V]),delete this[V]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return X2(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,H,V){this._$AK(C,V)}_$ET(C,H){let V=this.constructor.elementProperties.get(C),M=this.constructor._$Eu(C,V);if(M!==void 0&&V.reflect===!0){let e=(V.converter?.toAttribute!==void 0?V.converter:o1).toAttribute(H,V.type);this._$Em=C,e==null?this.removeAttribute(M):this.setAttribute(M,e),this._$Em=null}}_$AK(C,H){let V=this.constructor,M=V._$Eh.get(C);if(M!==void 0&&this._$Em!==M){let e=V.getPropertyOptions(M),r=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:o1;this._$Em=M;let t=r.fromAttribute(H,e.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(C,H,V,M=!1,e){if(C!==void 0){let r=this.constructor;if(M===!1&&(e=this[C]),V??=r.getPropertyOptions(C),!((V.hasChanged??k1)(e,H)||V.useDefault&&V.reflect&&e===this._$Ej?.get(C)&&!this.hasAttribute(r._$Eu(C,V))))return;this.C(C,H,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,H,{useDefault:V,reflect:M,wrapped:e},r){V&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,r??H??this[C]),e!==!0||r!==void 0)||(this._$AL.has(C)||(this.hasUpdated||V||(H=void 0),this._$AL.set(C,H)),M===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(H){Promise.reject(H)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,e]of this._$Ep)this[M]=e;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[M,e]of V){let{wrapped:r}=e,t=this[M];r!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,e,t)}}let C=!1,H=this._$AL;try{C=this.shouldUpdate(H),C?(this.willUpdate(H),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(H)):this._$EM()}catch(V){throw C=!1,this._$EM(),V}C&&this._$AE(H)}willUpdate(C){}_$AE(C){this._$EO?.forEach(H=>H.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(H=>this._$ET(H,this[H])),this._$EM()}updated(C){}firstUpdated(C){}};T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[i1("elementProperties")]=new Map,T[i1("finalized")]=new Map,y3?.({ReactiveElement:T}),(b1.reactiveElementVersions??=[]).push("2.1.2");var r2=globalThis,V5=L=>L,w1=r2.trustedTypes,L5=w1?w1.createPolicy("lit-html",{createHTML:L=>L}):void 0,o5="$lit$",_=`lit$${Math.random().toFixed(9).slice(2)}$`,a5="?"+_,b3=`<${a5}>`,I=document,A1=()=>I.createComment(""),d1=L=>L===null||typeof L!="object"&&typeof L!="function",t2=Array.isArray,k3=L=>t2(L)||typeof L?.[Symbol.iterator]=="function",C2=`[ 	
\f\r]`,a1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,M5=/-->/g,e5=/>/g,$=RegExp(`>|${C2}(?:([^\\s"'>=/]+)(${C2}*=${C2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),r5=/'/g,t5=/"/g,A5=/^(?:script|style|textarea|title)$/i,i2=L=>(C,...H)=>({_$litType$:L,strings:C,values:H}),n=i2(1),h0=i2(2),O0=i2(3),u=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),i5=new WeakMap,W=I.createTreeWalker(I,129);function d5(L,C){if(!t2(L)||!L.hasOwnProperty("raw"))throw Error("invalid template strings array");return L5!==void 0?L5.createHTML(C):C}var w3=(L,C)=>{let H=L.length-1,V=[],M,e=C===2?"<svg>":C===3?"<math>":"",r=a1;for(let t=0;t<H;t++){let i=L[t],a,A,o=-1,m=0;for(;m<i.length&&(r.lastIndex=m,A=r.exec(i),A!==null);)m=r.lastIndex,r===a1?A[1]==="!--"?r=M5:A[1]!==void 0?r=e5:A[2]!==void 0?(A5.test(A[2])&&(M=RegExp("</"+A[2],"g")),r=$):A[3]!==void 0&&(r=$):r===$?A[0]===">"?(r=M??a1,o=-1):A[1]===void 0?o=-2:(o=r.lastIndex-A[2].length,a=A[1],r=A[3]===void 0?$:A[3]==='"'?t5:r5):r===t5||r===r5?r=$:r===M5||r===e5?r=a1:(r=$,M=void 0);let p=r===$&&L[t+1].startsWith("/>")?" ":"";e+=r===a1?i+b3:o>=0?(V.push(a),i.slice(0,o)+o5+i.slice(o)+_+p):i+_+(o===-2?t:p)}return[d5(L,e+(L[H]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),V]},n1=class L{constructor({strings:C,_$litType$:H},V){let M;this.parts=[];let e=0,r=0,t=C.length-1,i=this.parts,[a,A]=w3(C,H);if(this.el=L.createElement(a,V),W.currentNode=this.el.content,H===2||H===3){let o=this.el.content.firstChild;o.replaceWith(...o.childNodes)}for(;(M=W.nextNode())!==null&&i.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let o of M.getAttributeNames())if(o.endsWith(o5)){let m=A[r++],p=M.getAttribute(o).split(_),k=/([.?@])?(.*)/.exec(m);i.push({type:1,index:e,name:k[2],strings:p,ctor:k[1]==="."?V2:k[1]==="?"?L2:k[1]==="@"?M2:q}),M.removeAttribute(o)}else o.startsWith(_)&&(i.push({type:6,index:e}),M.removeAttribute(o));if(A5.test(M.tagName)){let o=M.textContent.split(_),m=o.length-1;if(m>0){M.textContent=w1?w1.emptyScript:"";for(let p=0;p<m;p++)M.append(o[p],A1()),W.nextNode(),i.push({type:2,index:++e});M.append(o[m],A1())}}}else if(M.nodeType===8)if(M.data===a5)i.push({type:2,index:e});else{let o=-1;for(;(o=M.data.indexOf(_,o+1))!==-1;)i.push({type:7,index:e}),o+=_.length-1}e++}}static createElement(C,H){let V=I.createElement("template");return V.innerHTML=C,V}};function j(L,C,H=L,V){if(C===u)return C;let M=V!==void 0?H._$Co?.[V]:H._$Cl,e=d1(C)?void 0:C._$litDirective$;return M?.constructor!==e&&(M?._$AO?.(!1),e===void 0?M=void 0:(M=new e(L),M._$AT(L,H,V)),V!==void 0?(H._$Co??=[])[V]=M:H._$Cl=M),M!==void 0&&(C=j(L,M._$AS(L,C.values),M,V)),C}var H2=class{constructor(C,H){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=H}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:H},parts:V}=this._$AD,M=(C?.creationScope??I).importNode(H,!0);W.currentNode=M;let e=W.nextNode(),r=0,t=0,i=V[0];for(;i!==void 0;){if(r===i.index){let a;i.type===2?a=new p1(e,e.nextSibling,this,C):i.type===1?a=new i.ctor(e,i.name,i.strings,this,C):i.type===6&&(a=new e2(e,this,C)),this._$AV.push(a),i=V[++t]}r!==i?.index&&(e=W.nextNode(),r++)}return W.currentNode=I,M}p(C){let H=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(C,V,H),H+=V.strings.length-2):V._$AI(C[H])),H++}},p1=class L{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,H,V,M){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=C,this._$AB=H,this._$AM=V,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,H=this._$AM;return H!==void 0&&C?.nodeType===11&&(C=H.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,H=this){C=j(this,C,H),d1(C)?C===d||C==null||C===""?(this._$AH!==d&&this._$AR(),this._$AH=d):C!==this._$AH&&C!==u&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):k3(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==d&&d1(this._$AH)?this._$AA.nextSibling.data=C:this.T(I.createTextNode(C)),this._$AH=C}$(C){let{values:H,_$litType$:V}=C,M=typeof V=="number"?this._$AC(C):(V.el===void 0&&(V.el=n1.createElement(d5(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===M)this._$AH.p(H);else{let e=new H2(M,this),r=e.u(this.options);e.p(H),this.T(r),this._$AH=e}}_$AC(C){let H=i5.get(C.strings);return H===void 0&&i5.set(C.strings,H=new n1(C)),H}k(C){t2(this._$AH)||(this._$AH=[],this._$AR());let H=this._$AH,V,M=0;for(let e of C)M===H.length?H.push(V=new L(this.O(A1()),this.O(A1()),this,this.options)):V=H[M],V._$AI(e),M++;M<H.length&&(this._$AR(V&&V._$AB.nextSibling,M),H.length=M)}_$AR(C=this._$AA.nextSibling,H){for(this._$AP?.(!1,!0,H);C!==this._$AB;){let V=V5(C).nextSibling;V5(C).remove(),C=V}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,H,V,M,e){this.type=1,this._$AH=d,this._$AN=void 0,this.element=C,this.name=H,this._$AM=M,this.options=e,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=d}_$AI(C,H=this,V,M){let e=this.strings,r=!1;if(e===void 0)C=j(this,C,H,0),r=!d1(C)||C!==this._$AH&&C!==u,r&&(this._$AH=C);else{let t=C,i,a;for(C=e[0],i=0;i<e.length-1;i++)a=j(this,t[V+i],H,i),a===u&&(a=this._$AH[i]),r||=!d1(a)||a!==this._$AH[i],a===d?C=d:C!==d&&(C+=(a??"")+e[i+1]),this._$AH[i]=a}r&&!M&&this.j(C)}j(C){C===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},V2=class extends q{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===d?void 0:C}},L2=class extends q{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==d)}},M2=class extends q{constructor(C,H,V,M,e){super(C,H,V,M,e),this.type=5}_$AI(C,H=this){if((C=j(this,C,H,0)??d)===u)return;let V=this._$AH,M=C===d&&V!==d||C.capture!==V.capture||C.once!==V.once||C.passive!==V.passive,e=C!==d&&(V===d||M);M&&this.element.removeEventListener(this.name,this,V),e&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},e2=class{constructor(C,H,V){this.element=C,this.type=6,this._$AN=void 0,this._$AM=H,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(C){j(this,C)}};var P3=r2.litHtmlPolyfillSupport;P3?.(n1,p1),(r2.litHtmlVersions??=[]).push("3.3.3");var n5=(L,C,H)=>{let V=H?.renderBefore??C,M=V._$litPart$;if(M===void 0){let e=H?.renderBefore??null;V._$litPart$=M=new p1(C.insertBefore(A1(),e),e,void 0,H??{})}return M._$AI(L),M};var o2=globalThis,B=class extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let H=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=n5(H,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return u}};B._$litElement$=!0,B.finalized=!0,o2.litElementHydrateSupport?.({LitElement:B});var B3=o2.litElementPolyfillSupport;B3?.({LitElement:B});(o2.litElementVersions??=[]).push("4.2.2");var T3={attribute:!0,type:String,converter:o1,reflect:!1,hasChanged:k1},F3=(L=T3,C,H)=>{let{kind:V,metadata:M}=H,e=globalThis.litPropertyMetadata.get(M);if(e===void 0&&globalThis.litPropertyMetadata.set(M,e=new Map),V==="setter"&&((L=Object.create(L)).wrapped=!0),e.set(H.name,L),V==="accessor"){let{name:r}=H;return{set(t){let i=C.get.call(this);C.set.call(this,t),this.requestUpdate(r,i,L,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,L,t),t}}}if(V==="setter"){let{name:r}=H;return function(t){let i=this[r];C.call(this,t),this.requestUpdate(r,i,L,!0,t)}}throw Error("Unsupported decorator location: "+V)};function U(L){return(C,H)=>typeof H=="object"?F3(L,C,H):((V,M,e)=>{let r=M.hasOwnProperty(e);return M.constructor.createProperty(e,V),r?Object.getOwnPropertyDescriptor(M,e):void 0})(L,C,H)}function Y(L){return U({...L,state:!0,attribute:!1})}var G=(L,C,H)=>(H.configurable=!0,H.enumerable=!0,Reflect.decorate&&typeof C!="object"&&Object.defineProperty(L,C,H),H);function p5(L,C){return(H,V,M)=>{let e=r=>r.renderRoot?.querySelector(L)??null;if(C){let{get:r,set:t}=typeof V=="object"?H:M??(()=>{let i=Symbol();return{get(){return this[i]},set(a){this[i]=a}}})();return G(H,V,{get(){let i=r.call(this);return i===void 0&&(i=e(this),(i!==null||this.hasUpdated)&&t.call(this,i)),i}})}return G(H,V,{get(){return e(this)}})}}var P1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},J=L=>(...C)=>({_$litDirective$:L,values:C}),R=class{constructor(C){}get _$AU(){return this._$AM._$AU}_$AT(C,H,V){this._$Ct=C,this._$AM=H,this._$Ci=V}_$AS(C,H){return this.update(C,H)}update(C,H){return this.render(...H)}};var a2=J(class extends R{constructor(L){if(super(L),L.type!==P1.ATTRIBUTE||L.name!=="class"||L.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(L){return" "+Object.keys(L).filter(C=>L[C]).join(" ")+" "}update(L,[C]){if(this.st===void 0){this.st=new Set,L.strings!==void 0&&(this.nt=new Set(L.strings.join(" ").split(/\s/).filter(V=>V!=="")));for(let V in C)C[V]&&!this.nt?.has(V)&&this.st.add(V);return this.render(C)}let H=L.element.classList;for(let V of this.st)V in C||(H.remove(V),this.st.delete(V));for(let V in C){let M=!!C[V];M===this.st.has(V)||this.nt?.has(V)||(M?(H.add(V),this.st.add(V)):(H.remove(V),this.st.delete(V)))}return u}});var m5="important",_3=" !"+m5,m1=J(class extends R{constructor(L){if(super(L),L.type!==P1.ATTRIBUTE||L.name!=="style"||L.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(L){return Object.keys(L).reduce((C,H)=>{let V=L[H];return V==null?C:C+`${H=H.includes("-")?H:H.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${V};`},"")}update(L,[C]){let{style:H}=L.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(C)),this.render(C);for(let V of this.ft)C[V]==null&&(this.ft.delete(V),V.includes("-")?H.removeProperty(V):H[V]=null);for(let V in C){let M=C[V];if(M!=null){this.ft.add(V);let e=typeof M=="string"&&M.endsWith(_3);V.includes("-")||e?H.setProperty(V,e?M.slice(0,-11):M,e?m5:""):H[V]=M}}return u}});var E="xiaomi_pet_feeder",C1="xiaomi-pet-feeder-card",l1=`${C1}-editor`,X=["tile","overview","dial","graph","day"],R1=["status","bowl","eaten","goal","progress","next","log","plan","portions","feed"],R3=["icon","name","state","bowl","eaten","goal","progress","next","graph","plan","meals","portions","feed"],T1=["buttons","select","slider"],F1=["goal","progress"],_1=["card","plain"],A2={tile:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!1,progress:!1,next:!1,portions:!0,feed:!0},overview:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!0,progress:!0,next:!0,plan:!1,meals:!1,portions:!0,feed:!0},dial:{name:!0,state:!0,bowl:!0,eaten:!0,goal:!0,progress:!0,next:!0,plan:!1,meals:!1,portions:!0,feed:!0},graph:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!1,progress:!1,next:!0,graph:!0,plan:!1,meals:!1,portions:!0,feed:!0},day:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,goal:!0,progress:!0,next:!0,plan:!0,meals:!0,portions:!0,feed:!0}},s=L=>L.layout??"tile",E1=L=>R3.filter(C=>C in A2[L]),d2=(L,C)=>A2[L][C]??!1,g=(L,C)=>C in A2[s(L)]&&(L[`show_${C}`]??d2(s(L),C)),F=L=>L.portions_control??(s(L)==="overview"?"select":"buttons"),B1=(L,C)=>L===void 0||C.includes(L),D1=L=>{if(!B1(L.layout,X))throw new Error(`"layout" must be one of: ${X.join(", ")}`);if(!B1(L.portions_control,T1))throw new Error(`"portions_control" must be one of: ${T1.join(", ")}`);if(!B1(L.appearance,_1))throw new Error(`"appearance" must be one of: ${_1.join(", ")}`);if(!B1(L.dial_value,F1))throw new Error(`"dial_value" must be one of: ${F1.join(", ")}`);if(L.device!==void 0&&typeof L.device!="string")throw new Error('"device" must be the ID of a device');let{entities:C}=L;if(C!==void 0&&(typeof C!="object"||C===null||Array.isArray(C)))throw new Error(`"entities" must have one entity for each of: ${R1.join(", ")}`);if(C?.problems!==void 0&&!Array.isArray(C.problems))throw new Error('"entities.problems" must be a list of binary sensors')};var E3={status:"sensor.status",bowl:"sensor.bowl_food",eaten:"sensor.eaten_today",goal:"sensor.food_goal",progress:"sensor.schedule_progress",next:"calendar.feeding",log:"sensor.feeding_log",plan:"sensor.feedings_left",portions:"number.portions",feed:"button.dispense"},n2=L=>L.substring(0,L.indexOf(".")),D3=(L,C)=>{let H=new Map;for(let M of Object.values(L.entities))if(M?.device_id===C&&M.platform===E){let e=n2(M.entity_id);H.set(`${e}.${M.translation_key}`,M.entity_id)}let V={};for(let M of R1){let e=H.get(E3[M]);e&&(V[M]=e)}return V},N1=L=>Object.values(L.entities).find(C=>C?.platform===E&&C.device_id&&L.devices[C.device_id])?.device_id??void 0,v1=(L,C)=>{let H=C?L.entities[C]:void 0;return H?.platform===E?H.device_id??void 0:void 0},f=(L,C)=>{if(!C.device)return C.entities??{};let H=D3(L,C.device);return C.goal_entity&&(H.goal=C.goal_entity),H},H1=L=>[...R1.flatMap(C=>L[C]??[]),...L.problems??[]],x1=L=>L.status??L.bowl??L.eaten??L.feed??H1(L)[0],y=L=>L!==void 0&&L.state!=="unavailable"&&L.state!=="unknown";var N3=new Set("primary accent red pink purple deep-purple indigo blue light-blue cyan teal green light-green lime yellow amber orange deep-orange brown light-grey grey dark-grey blue-grey black white primary-text secondary-text disabled".split(" ")),v5=L=>N3.has(L)?`var(--${L}-color)`:L,x5=L=>{if(L.time_format==="language"||L.time_format==="system"){let C=L.time_format==="language"?L.language:void 0;return new Date(2023,0,1,22).toLocaleString(C).includes("10")}return L.time_format==="12"},$3=L=>L.locale.time_zone==="local"&&Intl.DateTimeFormat().resolvedOptions().timeZone||L.config.time_zone,Z1=(L,C,H=$3(L))=>new Intl.DateTimeFormat(L.locale.language,{hour:"numeric",minute:"2-digit",hourCycle:x5(L.locale)?"h12":"h23",timeZone:H}).format(C),p2=(L,C)=>{let H=new Date(Date.UTC(2024,0,1,C));return x5(L.locale)?new Intl.DateTimeFormat(L.locale.language,{hour:"numeric",hourCycle:"h12",timeZone:"UTC"}).format(H):Z1(L,H,"UTC")},s1=(L,C)=>{let H=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23",timeZone:C}).formatToParts(L),V=M=>Number(H.find(e=>e.type===M)?.value??0);return{year:V("year"),month:V("month"),day:V("day"),hour:V("hour"),minute:V("minute"),second:V("second")}},l5=({year:L,month:C,day:H,hour:V,minute:M,second:e})=>Date.UTC(L,C-1,H,V,M,e),m2=(L,C)=>{let H=l5(L),V=H;for(let M=0;M<2;M++)V+=H-l5(s1(new Date(V),C));return new Date(V)},Z5=(L,C)=>m2({...s1(L,C),hour:0,minute:0,second:0},C),W3=["cs","de","fi","fr","sk","sv"],l2=(L,C)=>`${Math.round(C)}${W3.includes(L.locale.language.split("-")[0])?" ":""}%`;var u5=10,s5={food_stuck:"error",bowl_error:"error",food_low:"warning",low_intake:"warning",refill_due:"warning"},I3="dispensing",l=(L,C)=>C?L.states[C]:void 0,S5=(L,C)=>l(L,C.status)?.state===I3,c5=(L,C)=>{let H=l(L,C.status);if(H&&s5[H.state])return{severity:s5[H.state],stateObj:H,text:L.formatEntityState(H)};for(let V of C.problems??[]){let M=l(L,V);if(M?.state==="on")return{severity:"warning",stateObj:M,text:L.formatEntityName(M,{type:"entity"})||L.formatEntityName(M)}}},U3=/^(\d+)-(\d+)-(\d+)[ T](\d+):(\d+)/,G3=(L,C)=>{if(!C||C.state==="unavailable")return;if(!C.entity_id.startsWith("calendar.")){let i=new Date(C.state);return isNaN(i.getTime())?void 0:i}let H=U3.exec(String(C.attributes.start_time??""));if(!H)return;let[V,M,e,r,t]=H.slice(1).map(Number);return m2({year:V,month:M,day:e,hour:r,minute:t,second:0},L.config.time_zone)},h5=(L,C)=>{let H=G3(L,C);return H&&Z1(L,H)},O5=L=>{if(!L)return;let{min:C,max:H,step:V}=L.attributes,M=Number(L.state);return{stateObj:L,value:y(L)&&!isNaN(M)?M:C??1,min:C??1,max:H??15,step:V||1}},v2=L=>{let C=y(L)?Number(L.state):NaN;return C>0?C:void 0},x2=(L,C)=>{let H=v2(C),V=y(L)?Number(L.state):NaN;return H&&!isNaN(V)?V/H*100:void 0},z3=5,g5=({value:L,min:C,max:H,step:V})=>{let M=[];for(let e=C;e<=H&&M.length<z3;e+=V)M.push(e);return M.includes(L)||(M[M.length-1]=L),M},f5=L=>{let C=L.split(".")[0];return{domain:C,service:["button","input_button"].includes(C)?"press":"turn_on"}};var y5={pending:D2,dispensed:E2,manual:q2,failed:R2,skipped:U2,meal:z2},Q3=["food_stuck","out_of_food","bowl_full","interrupted_by_update"],b5=L=>{let C=Q3.find(H=>H===L);return C?`day.${C}`:"day.failed"},K3={app:"day.app",button:"day.button"},j3=12e4,k5=L=>Array.isArray(L)?L:[],q3=L=>k5(L?.attributes.feedings).map(({time:C,portions:H,state:V,result:M})=>{let e=["pending","dispensed","skipped"].find(r=>r===V);return{kind:e??"failed",time:new Date(C??NaN),label:e?`day.${e}`:b5(M),portions:H,stateObj:L}}),Y3=L=>k5(L?.attributes.records).map(({time:C,type:H,grams:V,portions:M,source:e,result:r})=>{let t={time:new Date(C??NaN),stateObj:L};if(H==="meal")return{...t,kind:"meal",label:"day.meal",grams:V??0};let i={portions:M??void 0};if(r&&r!=="ok")return{...t,...i,kind:"failed",label:b5(r)};let a=K3[e??""];return{...t,...i,kind:a?"manual":"dispensed",label:a??"day.dispensed"}}),w5=(L,C,H)=>{let V=H.plan?q3(l(L,C.plan)):[],M=Y3(l(L,C.log)).filter(e=>e.kind==="meal"?H.meals:H.plan&&(e.kind==="manual"||!V.some(({time:r})=>Math.abs(r.getTime()-e.time.getTime())<=j3)));return[...V,...M].filter(({time:e})=>!isNaN(e.getTime())).sort((e,r)=>r.time.getTime()-e.time.getTime())};var P5=()=>new Array(24).fill(0),B5=(L,C)=>{let H=L?.attributes.records;if(!Array.isArray(H))return;let V=P5();for(let{time:M,type:e,grams:r}of H){if(e!=="meal"||!M||!r)continue;let t=new Date(M);isNaN(t.getTime())||(V[s1(t,C).hour]+=r)}return V},J3=(L,C)=>{let H=P5(),V;for(let{s:M,lu:e}of L){let r=M===""?NaN:Number(M);if(!isNaN(r)){if(V!==void 0){let t=r>=V?r-V:r;H[s1(new Date(e*1e3),C).hour]+=t}V=r}}return H},T5=async(L,C,H=new Date)=>{let V=L.config.time_zone,M=await L.callWS({type:"history/history_during_period",start_time:Z5(H,V).toISOString(),entity_ids:[C],minimal_response:!0,no_attributes:!0,significant_changes_only:!1});return J3(M[C]??[],V)};var D=(L,C,H)=>{L.dispatchEvent(new CustomEvent(C,{bubbles:!0,composed:!0,detail:H}))};var X3=()=>{let L=document.body.querySelector("action-handler");if(L)return L;let C=document.createElement("action-handler");return document.body.appendChild(C),C},F5=J(class extends R{update(L,[C]){return X3().bind?.(L.element,C),u}render(L){return u}}),N=L=>L!==void 0&&L.action!=="none",_5=(L,C,H)=>D(L,"hass-action",{config:C,action:H}),R5=(L,C)=>D(L,"hass-more-info",{entityId:C});var E5={"card.name":"Futterautomat","card.description":"Futter im Napf, heute gefressenes Futter und eine Taste, um dein Haustier zu f\xFCttern.","card.in_bowl":"{value} im Napf","card.eaten_today":"{value} heute gefressen","card.progress":"{value} des Plans","card.of_goal":"{value} von {goal}","card.percent_of_goal":"{value} von {goal}","card.goal_percent":"{value} des Ziels","card.no_records":"Heute keine Eintr\xE4ge","card.next_feeding":"N\xE4chste F\xFCtterung {time}","card.feed":"F\xFCttern","card.portions":"Portionen","card.portion":"Portion","card.portions_unit":"Portionen","card.grams":"\u2248 {grams} g","card.no_feeder":"W\xE4hle einen Futterautomaten oder seine Entit\xE4ten","card.device_not_found":"Dieser Futterautomat existiert nicht mehr","label.bowl":"Im Napf","label.eaten":"Heute gefressen","label.progress":"Zeitplan","label.eaten_of":"Gefressen / {goal}","label.goal":"Tagesziel","label.next":"N\xE4chste F\xFCtterung","label.state":"Status","day.pending":"Geplant","day.dispensed":"Ausgegeben","day.skipped":"Heute ausgelassen","day.failed":"Fehlgeschlagen","day.food_stuck":"Futterstau","day.out_of_food":"Kein Futter","day.bowl_full":"Napf voll","day.interrupted_by_update":"Durch ein Update unterbrochen","day.app":"Aus der Ferne ausgegeben","day.button":"Von Hand ausgegeben","day.meal":"Gefressen","editor.source":"Datenquelle","editor.source.device":"Futterautomat","editor.source.entities":"Entit\xE4ten","editor.device":"Futterautomat","editor.entities":"Entit\xE4ten","editor.entities.status":"Status","editor.entities.bowl":"Futter im Napf","editor.entities.eaten":"Heute gefressenes Futter","editor.entities.goal":"Futterziel heute","editor.entities.goal_helper":"Ein eigener Sensor oder eine eigene Zahl, in Gramm","editor.entities.progress":"Fortschritt des Zeitplans","editor.entities.next":"N\xE4chste F\xFCtterung","editor.entities.next_helper":"Ein Kalender oder ein Zeitstempel-Sensor","editor.entities.log":"Futterprotokoll","editor.entities.log_helper":"Optional, f\xFCr das Diagramm. Ohne es nutzt das Diagramm den Verlauf des heute gefressenen Futters","editor.entities.plan":"Geplante F\xFCtterungen","editor.entities.plan_helper":"Optional, f\xFCr die F\xFCtterungen des Tages: der Sensor der heute verbleibenden F\xFCtterungen","editor.entities.portions":"Auszugebende Portionen","editor.entities.feed":"Taste zum F\xFCttern","editor.entities.problems":"Warnungen","editor.entities.problems_helper":"Werden angezeigt, solange sie aktiv sind","editor.layout":"Layout","editor.layout.tile":"Kachel","editor.layout.overview":"\xDCbersicht","editor.layout.dial":"Rund","editor.layout.graph":"Diagramm","editor.layout.day":"Tagesplan","editor.displayed_elements":"Angezeigte Elemente","editor.element.icon":"Symbol","editor.element.name":"Name","editor.element.state":"Status und Warnungen","editor.element.bowl":"Futter im Napf","editor.element.eaten":"Heute gefressenes Futter","editor.element.goal":"Futterziel","editor.element.progress":"Fortschritt des Zeitplans","editor.element.next":"N\xE4chste F\xFCtterung","editor.element.graph":"Diagramm des Tages","editor.element.plan":"F\xFCtterungen des Tages","editor.element.meals":"Was dein Haustier gefressen hat","editor.element.portions":"Portionen","editor.element.feed":"Taste zum F\xFCttern","editor.goal_entity":"Anderes Futterziel","editor.goal_entity_helper":"Standardm\xE4\xDFig das f\xFCr heute geplante Futter","editor.dial_value":"Der Bogen misst","editor.dial_value.goal":"Futterziel","editor.dial_value.progress":"Zeitplan","editor.style":"Stil","editor.appearance":"Rahmen","editor.appearance.card":"Karte","editor.appearance.plain":"Ohne Rahmen, wie More-Info","editor.controls":"Bedienelemente","editor.portions_control":"Steuerung der Portionen","editor.portions_control.buttons":"Tasten","editor.portions_control.select":"Segmente","editor.portions_control.slider":"Schieberegler","editor.action_name":"Text der Taste"};var Z2={"card.name":"Pet feeder","card.description":"Food in the bowl, food eaten today and a button to feed your pet.","card.in_bowl":"{value} in the bowl","card.eaten_today":"{value} eaten today","card.progress":"{value} of the schedule","card.of_goal":"{value} of {goal}","card.percent_of_goal":"{value} of {goal}","card.goal_percent":"{value} of the goal","card.no_records":"No records today","card.next_feeding":"Next feeding {time}","card.feed":"Feed","card.portions":"Portions","card.portion":"portion","card.portions_unit":"portions","card.grams":"\u2248 {grams} g","card.no_feeder":"Choose a feeder or its entities","card.device_not_found":"This feeder no longer exists","label.bowl":"In the bowl","label.eaten":"Eaten today","label.progress":"Schedule","label.eaten_of":"Eaten of {goal}","label.goal":"Today's goal","label.next":"Next feeding","label.state":"Status","day.pending":"Scheduled","day.dispensed":"Dispensed","day.skipped":"Skipped today","day.failed":"Failed","day.food_stuck":"Food jam","day.out_of_food":"Out of food","day.bowl_full":"Bowl full","day.interrupted_by_update":"Interrupted by an update","day.app":"Dispensed remotely","day.button":"Dispensed by hand","day.meal":"Ate","editor.source":"Data source","editor.source.device":"Feeder","editor.source.entities":"Entities","editor.device":"Feeder","editor.entities":"Entities","editor.entities.status":"Status","editor.entities.bowl":"Food in the bowl","editor.entities.eaten":"Food eaten today","editor.entities.goal":"Food goal today","editor.entities.goal_helper":"A sensor or a number of your own, in grams","editor.entities.progress":"Schedule progress","editor.entities.next":"Next feeding","editor.entities.next_helper":"A calendar or a timestamp sensor","editor.entities.log":"Feeding log","editor.entities.log_helper":"Optional, for the graph. Without it, the graph uses the history of the food eaten today","editor.entities.plan":"Scheduled feedings","editor.entities.plan_helper":"Optional, for the feedings of the day: the sensor of the feedings left today","editor.entities.portions":"Portions to dispense","editor.entities.feed":"Feed button","editor.entities.problems":"Alerts","editor.entities.problems_helper":"Shown while they are on","editor.layout":"Layout","editor.layout.tile":"Tile","editor.layout.overview":"Overview","editor.layout.dial":"Dial","editor.layout.graph":"Graph","editor.layout.day":"Daily plan","editor.displayed_elements":"Displayed elements","editor.element.icon":"Icon","editor.element.name":"Name","editor.element.state":"Status and alerts","editor.element.bowl":"Food in the bowl","editor.element.eaten":"Food eaten today","editor.element.goal":"Food goal","editor.element.progress":"Schedule progress","editor.element.next":"Next feeding","editor.element.graph":"Graph of the day","editor.element.plan":"Feedings of the day","editor.element.meals":"What your pet ate","editor.element.portions":"Portions","editor.element.feed":"Feed button","editor.goal_entity":"Another food goal","editor.goal_entity_helper":"By default, the food scheduled for today","editor.dial_value":"The arc measures","editor.dial_value.goal":"Food goal","editor.dial_value.progress":"Schedule","editor.style":"Style","editor.appearance":"Frame","editor.appearance.card":"Card","editor.appearance.plain":"Frameless, like more-info","editor.controls":"Controls","editor.portions_control":"Portions control","editor.portions_control.buttons":"Buttons","editor.portions_control.select":"Segments","editor.portions_control.slider":"Slider","editor.action_name":"Text of the button"};var D5={"card.name":"Comedero de mascotas","card.description":"Comida en el cuenco, comida consumida hoy y un bot\xF3n para alimentar a tu mascota.","card.in_bowl":"{value} en el cuenco","card.eaten_today":"{value} comidos hoy","card.progress":"{value} del programa","card.of_goal":"{value} de {goal}","card.percent_of_goal":"{value} de {goal}","card.goal_percent":"{value} de la meta","card.no_records":"Sin registros hoy","card.next_feeding":"Pr\xF3xima comida {time}","card.feed":"Alimentar","card.portions":"Porciones","card.portion":"porci\xF3n","card.portions_unit":"porciones","card.grams":"\u2248 {grams} g","card.no_feeder":"Elige un comedero o sus entidades","card.device_not_found":"Este comedero ya no existe","label.bowl":"En el cuenco","label.eaten":"Comido hoy","label.progress":"Programa","label.eaten_of":"Comido de {goal}","label.goal":"Meta de hoy","label.next":"Pr\xF3xima comida","label.state":"Estado","day.pending":"Programada","day.dispensed":"Dispensada","day.skipped":"Omitida hoy","day.failed":"Fall\xF3","day.food_stuck":"Atasco de comida","day.out_of_food":"Sin comida","day.bowl_full":"Cuenco lleno","day.interrupted_by_update":"Interrumpida por una actualizaci\xF3n","day.app":"Dispensada a distancia","day.button":"Dispensada a mano","day.meal":"Comi\xF3","editor.source":"Origen de los datos","editor.source.device":"Comedero","editor.source.entities":"Entidades","editor.device":"Comedero","editor.entities":"Entidades","editor.entities.status":"Estado","editor.entities.bowl":"Comida en el cuenco","editor.entities.eaten":"Comida consumida hoy","editor.entities.goal":"Meta de comida de hoy","editor.entities.goal_helper":"Un sensor o un n\xFAmero tuyo, en gramos","editor.entities.progress":"Progreso del programa","editor.entities.next":"Pr\xF3xima comida","editor.entities.next_helper":"Un calendario o un sensor de fecha y hora","editor.entities.log":"Registro de alimentaci\xF3n","editor.entities.log_helper":"Opcional, para el gr\xE1fico. Sin \xE9l, el gr\xE1fico usa el historial de la comida consumida hoy","editor.entities.plan":"Comidas programadas","editor.entities.plan_helper":"Opcional, para las comidas del d\xEDa: el sensor de comidas restantes hoy","editor.entities.portions":"Porciones a dispensar","editor.entities.feed":"Bot\xF3n para alimentar","editor.entities.problems":"Alertas","editor.entities.problems_helper":"Se muestran mientras est\xE1n activas","editor.layout":"Dise\xF1o","editor.layout.tile":"Tile","editor.layout.overview":"Resumen","editor.layout.dial":"Circular","editor.layout.graph":"Gr\xE1fico","editor.layout.day":"Plan del d\xEDa","editor.displayed_elements":"Elementos visibles","editor.element.icon":"Icono","editor.element.name":"Nombre","editor.element.state":"Estado y alertas","editor.element.bowl":"Comida en el cuenco","editor.element.eaten":"Comida consumida hoy","editor.element.goal":"Meta de comida","editor.element.progress":"Progreso del programa","editor.element.next":"Pr\xF3xima comida","editor.element.graph":"Gr\xE1fico del d\xEDa","editor.element.plan":"Comidas del d\xEDa","editor.element.meals":"Lo que comi\xF3","editor.element.portions":"Porciones","editor.element.feed":"Bot\xF3n para alimentar","editor.goal_entity":"Otra meta de comida","editor.goal_entity_helper":"Por defecto, la comida programada para hoy","editor.dial_value":"El arco mide","editor.dial_value.goal":"Meta de comida","editor.dial_value.progress":"Programa","editor.style":"Estilo","editor.appearance":"Marco","editor.appearance.card":"Tarjeta","editor.appearance.plain":"Sin marco, como more-info","editor.controls":"Controles","editor.portions_control":"Control de porciones","editor.portions_control.buttons":"Botones","editor.portions_control.select":"Segmentos","editor.portions_control.slider":"Deslizador","editor.action_name":"Texto del bot\xF3n"};var N5={"card.name":"Distributeur de croquettes","card.description":"Nourriture dans la gamelle, nourriture mang\xE9e aujourd'hui et un bouton pour nourrir votre animal.","card.in_bowl":"{value} dans la gamelle","card.eaten_today":"{value} mang\xE9s aujourd'hui","card.progress":"{value} du programme","card.of_goal":"{value} sur {goal}","card.percent_of_goal":"{value} de {goal}","card.goal_percent":"{value} de l'objectif","card.no_records":"Aucun enregistrement aujourd'hui","card.next_feeding":"Prochain repas {time}","card.feed":"Nourrir","card.portions":"Portions","card.portion":"portion","card.portions_unit":"portions","card.grams":"\u2248 {grams} g","card.no_feeder":"Choisissez un distributeur ou ses entit\xE9s","card.device_not_found":"Ce distributeur n'existe plus","label.bowl":"Dans la gamelle","label.eaten":"Mang\xE9 aujourd'hui","label.progress":"Programme","label.eaten_of":"Mang\xE9 sur {goal}","label.goal":"Objectif du jour","label.next":"Prochain repas","label.state":"\xC9tat","day.pending":"Programm\xE9","day.dispensed":"Distribu\xE9","day.skipped":"Ignor\xE9 aujourd'hui","day.failed":"\xC9chec","day.food_stuck":"Nourriture bloqu\xE9e","day.out_of_food":"Plus de nourriture","day.bowl_full":"Gamelle pleine","day.interrupted_by_update":"Interrompu par une mise \xE0 jour","day.app":"Distribu\xE9 \xE0 distance","day.button":"Distribu\xE9 \xE0 la main","day.meal":"A mang\xE9","editor.source":"Source des donn\xE9es","editor.source.device":"Distributeur","editor.source.entities":"Entit\xE9s","editor.device":"Distributeur","editor.entities":"Entit\xE9s","editor.entities.status":"\xC9tat","editor.entities.bowl":"Nourriture dans la gamelle","editor.entities.eaten":"Nourriture mang\xE9e aujourd'hui","editor.entities.goal":"Objectif de nourriture du jour","editor.entities.goal_helper":"Un capteur ou un nombre \xE0 vous, en grammes","editor.entities.progress":"Progression du programme","editor.entities.next":"Prochain repas","editor.entities.next_helper":"Un calendrier ou un capteur d'horodatage","editor.entities.log":"Journal des repas","editor.entities.log_helper":"Facultatif, pour le graphique. Sans lui, le graphique utilise l'historique de la nourriture mang\xE9e aujourd'hui","editor.entities.plan":"Repas programm\xE9s","editor.entities.plan_helper":"Facultatif, pour les repas du jour : le capteur des repas restants aujourd'hui","editor.entities.portions":"Portions \xE0 distribuer","editor.entities.feed":"Bouton pour nourrir","editor.entities.problems":"Alertes","editor.entities.problems_helper":"Affich\xE9es tant qu'elles sont actives","editor.layout":"Disposition","editor.layout.tile":"Tuile","editor.layout.overview":"Aper\xE7u","editor.layout.dial":"Cadran","editor.layout.graph":"Graphique","editor.layout.day":"Programme du jour","editor.displayed_elements":"\xC9l\xE9ments affich\xE9s","editor.element.icon":"Ic\xF4ne","editor.element.name":"Nom","editor.element.state":"\xC9tat et alertes","editor.element.bowl":"Nourriture dans la gamelle","editor.element.eaten":"Nourriture mang\xE9e aujourd'hui","editor.element.goal":"Objectif de nourriture","editor.element.progress":"Progression du programme","editor.element.next":"Prochain repas","editor.element.graph":"Graphique du jour","editor.element.plan":"Repas du jour","editor.element.meals":"Ce que votre animal a mang\xE9","editor.element.portions":"Portions","editor.element.feed":"Bouton pour nourrir","editor.goal_entity":"Autre objectif de nourriture","editor.goal_entity_helper":"Par d\xE9faut, la nourriture programm\xE9e aujourd'hui","editor.dial_value":"L'arc mesure","editor.dial_value.goal":"Objectif","editor.dial_value.progress":"Programme","editor.style":"Style","editor.appearance":"Cadre","editor.appearance.card":"Carte","editor.appearance.plain":"Sans cadre, comme more-info","editor.controls":"Commandes","editor.portions_control":"Commande des portions","editor.portions_control.buttons":"Boutons","editor.portions_control.select":"Segments","editor.portions_control.slider":"Curseur","editor.action_name":"Texte du bouton"};var $5={"card.name":"Distributore di cibo","card.description":"Cibo nella ciotola, cibo mangiato oggi e un pulsante per nutrire il tuo animale.","card.in_bowl":"{value} nella ciotola","card.eaten_today":"{value} mangiati oggi","card.progress":"{value} del programma","card.of_goal":"{value} su {goal}","card.percent_of_goal":"{value} di {goal}","card.goal_percent":"{value} dell'obiettivo","card.no_records":"Nessuna registrazione oggi","card.next_feeding":"Prossimo pasto {time}","card.feed":"Nutri","card.portions":"Porzioni","card.portion":"porzione","card.portions_unit":"porzioni","card.grams":"\u2248 {grams} g","card.no_feeder":"Scegli un distributore o le sue entit\xE0","card.device_not_found":"Questo distributore non esiste pi\xF9","label.bowl":"Nella ciotola","label.eaten":"Mangiato oggi","label.progress":"Programma","label.eaten_of":"Mangiato su {goal}","label.goal":"Obiettivo di oggi","label.next":"Prossimo pasto","label.state":"Stato","day.pending":"Programmato","day.dispensed":"Erogato","day.skipped":"Saltato oggi","day.failed":"Non riuscito","day.food_stuck":"Cibo incastrato","day.out_of_food":"Cibo esaurito","day.bowl_full":"Ciotola piena","day.interrupted_by_update":"Interrotto da un aggiornamento","day.app":"Erogato a distanza","day.button":"Erogato a mano","day.meal":"Ha mangiato","editor.source":"Origine dei dati","editor.source.device":"Distributore","editor.source.entities":"Entit\xE0","editor.device":"Distributore","editor.entities":"Entit\xE0","editor.entities.status":"Stato","editor.entities.bowl":"Cibo nella ciotola","editor.entities.eaten":"Cibo mangiato oggi","editor.entities.goal":"Obiettivo di cibo di oggi","editor.entities.goal_helper":"Un tuo sensore o numero, in grammi","editor.entities.progress":"Avanzamento del programma","editor.entities.next":"Prossimo pasto","editor.entities.next_helper":"Un calendario o un sensore di data e ora","editor.entities.log":"Registro di alimentazione","editor.entities.log_helper":"Facoltativo, per il grafico. Senza, il grafico usa lo storico del cibo mangiato oggi","editor.entities.plan":"Pasti programmati","editor.entities.plan_helper":"Facoltativo, per i pasti del giorno: il sensore dei pasti rimanenti oggi","editor.entities.portions":"Porzioni da erogare","editor.entities.feed":"Pulsante per nutrire","editor.entities.problems":"Avvisi","editor.entities.problems_helper":"Mostrati finch\xE9 sono attivi","editor.layout":"Layout","editor.layout.tile":"Riquadro","editor.layout.overview":"Panoramica","editor.layout.dial":"Circolare","editor.layout.graph":"Grafico","editor.layout.day":"Piano del giorno","editor.displayed_elements":"Elementi visualizzati","editor.element.icon":"Icona","editor.element.name":"Nome","editor.element.state":"Stato e avvisi","editor.element.bowl":"Cibo nella ciotola","editor.element.eaten":"Cibo mangiato oggi","editor.element.goal":"Obiettivo di cibo","editor.element.progress":"Avanzamento del programma","editor.element.next":"Prossimo pasto","editor.element.graph":"Grafico del giorno","editor.element.plan":"Pasti del giorno","editor.element.meals":"Cosa ha mangiato il tuo animale","editor.element.portions":"Porzioni","editor.element.feed":"Pulsante per nutrire","editor.goal_entity":"Altro obiettivo di cibo","editor.goal_entity_helper":"Di norma, il cibo programmato per oggi","editor.dial_value":"L'arco misura","editor.dial_value.goal":"Obiettivo","editor.dial_value.progress":"Programma","editor.style":"Stile","editor.appearance":"Cornice","editor.appearance.card":"Scheda","editor.appearance.plain":"Senza cornice, come more-info","editor.controls":"Controlli","editor.portions_control":"Controllo delle porzioni","editor.portions_control.buttons":"Pulsanti","editor.portions_control.select":"Segmenti","editor.portions_control.slider":"Cursore","editor.action_name":"Testo del pulsante"};var $1={"card.name":"Comedouro","card.description":"Comida na tigela, comida ingerida hoje e um bot\xE3o para alimentar o seu animal.","card.in_bowl":"{value} na tigela","card.eaten_today":"{value} comidos hoje","card.progress":"{value} do programa","card.of_goal":"{value} de {goal}","card.percent_of_goal":"{value} de {goal}","card.goal_percent":"{value} da meta","card.no_records":"Sem registos hoje","card.next_feeding":"Pr\xF3xima refei\xE7\xE3o {time}","card.feed":"Alimentar","card.portions":"Por\xE7\xF5es","card.portion":"por\xE7\xE3o","card.portions_unit":"por\xE7\xF5es","card.grams":"\u2248 {grams} g","card.no_feeder":"Escolha um comedouro ou as suas entidades","card.device_not_found":"Este comedouro j\xE1 n\xE3o existe","label.bowl":"Na tigela","label.eaten":"Comido hoje","label.progress":"Programa","label.eaten_of":"Comido de {goal}","label.goal":"Meta de hoje","label.next":"Pr\xF3xima refei\xE7\xE3o","label.state":"Estado","day.pending":"Programada","day.dispensed":"Dispensada","day.skipped":"Ignorada hoje","day.failed":"Falhou","day.food_stuck":"Comida encravada","day.out_of_food":"Sem comida","day.bowl_full":"Tigela cheia","day.interrupted_by_update":"Interrompida por uma atualiza\xE7\xE3o","day.app":"Dispensada \xE0 dist\xE2ncia","day.button":"Dispensada \xE0 m\xE3o","day.meal":"Comeu","editor.source":"Origem dos dados","editor.source.device":"Comedouro","editor.source.entities":"Entidades","editor.device":"Comedouro","editor.entities":"Entidades","editor.entities.status":"Estado","editor.entities.bowl":"Comida na tigela","editor.entities.eaten":"Comida ingerida hoje","editor.entities.goal":"Meta de comida de hoje","editor.entities.goal_helper":"Um sensor ou um n\xFAmero seu, em gramas","editor.entities.progress":"Progresso do programa","editor.entities.next":"Pr\xF3xima refei\xE7\xE3o","editor.entities.next_helper":"Um calend\xE1rio ou um sensor de data e hora","editor.entities.log":"Registo de alimenta\xE7\xE3o","editor.entities.log_helper":"Opcional, para o gr\xE1fico. Sem ele, o gr\xE1fico usa o hist\xF3rico da comida ingerida hoje","editor.entities.plan":"Refei\xE7\xF5es programadas","editor.entities.plan_helper":"Opcional, para as refei\xE7\xF5es do dia: o sensor das refei\xE7\xF5es restantes hoje","editor.entities.portions":"Por\xE7\xF5es a dispensar","editor.entities.feed":"Bot\xE3o para alimentar","editor.entities.problems":"Alertas","editor.entities.problems_helper":"Mostrados enquanto est\xE3o ativos","editor.layout":"Esquema","editor.layout.tile":"Mosaico","editor.layout.overview":"Resumo","editor.layout.dial":"Circular","editor.layout.graph":"Gr\xE1fico","editor.layout.day":"Plano do dia","editor.displayed_elements":"Elementos vis\xEDveis","editor.element.icon":"\xCDcone","editor.element.name":"Nome","editor.element.state":"Estado e alertas","editor.element.bowl":"Comida na tigela","editor.element.eaten":"Comida ingerida hoje","editor.element.goal":"Meta de comida","editor.element.progress":"Progresso do programa","editor.element.next":"Pr\xF3xima refei\xE7\xE3o","editor.element.graph":"Gr\xE1fico do dia","editor.element.plan":"Refei\xE7\xF5es do dia","editor.element.meals":"O que o seu animal comeu","editor.element.portions":"Por\xE7\xF5es","editor.element.feed":"Bot\xE3o para alimentar","editor.goal_entity":"Outra meta de comida","editor.goal_entity_helper":"Por predefini\xE7\xE3o, a comida programada para hoje","editor.dial_value":"O arco mede","editor.dial_value.goal":"Meta de comida","editor.dial_value.progress":"Programa","editor.style":"Estilo","editor.appearance":"Moldura","editor.appearance.card":"Cart\xE3o","editor.appearance.plain":"Sem moldura, como o more-info","editor.controls":"Controlos","editor.portions_control":"Controlo das por\xE7\xF5es","editor.portions_control.buttons":"Bot\xF5es","editor.portions_control.select":"Segmentos","editor.portions_control.slider":"Controlo deslizante","editor.action_name":"Texto do bot\xE3o"};var W5={...$1,"card.name":"Alimentador","card.description":"Comida na tigela, comida consumida hoje e um bot\xE3o para alimentar seu pet.","card.progress":"{value} da programa\xE7\xE3o","card.no_records":"Sem registros hoje","card.no_feeder":"Escolha um alimentador ou suas entidades","card.device_not_found":"Este alimentador n\xE3o existe mais","label.progress":"Programa\xE7\xE3o","label.state":"Status","day.skipped":"Pulada hoje","day.food_stuck":"Comida presa","editor.source.device":"Alimentador","editor.device":"Alimentador","editor.entities.status":"Status","editor.entities.eaten":"Comida consumida hoje","editor.entities.progress":"Progresso da programa\xE7\xE3o","editor.entities.log":"Registro de alimenta\xE7\xE3o","editor.entities.log_helper":"Opcional, para o gr\xE1fico. Sem ele, o gr\xE1fico usa o hist\xF3rico da comida consumida hoje","editor.layout":"Layout","editor.layout.tile":"Bloco","editor.element.state":"Status e alertas","editor.element.eaten":"Comida consumida hoje","editor.element.progress":"Progresso da programa\xE7\xE3o","editor.element.meals":"O que seu pet comeu","editor.goal_entity_helper":"Por padr\xE3o, a comida programada para hoje","editor.dial_value.progress":"Programa\xE7\xE3o","editor.controls":"Controles","editor.portions_control":"Controle das por\xE7\xF5es","editor.portions_control.slider":"Controle deslizante"};var I5={de:E5,en:Z2,es:D5,fr:N5,it:$5,pt:$1,"pt-BR":W5},C0=()=>(document.querySelector("home-assistant")?.hass?.language??document.documentElement.lang)||"en",h=(L,C,H={})=>{let V=L?.language??C0();return(I5[V]??I5[V.split("-")[0]]??Z2)[C].replace(/\{(\w+)\}/g,(e,r)=>String(H[r]??""))};var G5=56,W1=8,H0=9,s2=56,u1=42,z5=12,S1=12,V0=28,U5=L=>Math.max(1,Math.ceil((L+W1)/(G5+W1))),c1=L=>L.reduce((C,H)=>C+H+z5,0),Q5=L=>L*(G5+W1)-W1,I1=L=>{let C=(...A)=>A.filter(o=>g(L,o)).length,H=L.grid_options?.columns,V=typeof H=="number"&&H<H0,M=C("portions","feed"),r=V?new Array(M).fill(u1):M?[u1]:[],t,i;switch(s(L)){case"tile":t=(C("icon","name","state","bowl","eaten","progress","next")?s2:S1)+c1(r);break;case"overview":{let A=C("bowl","eaten","progress"),o=F(L)==="buttons"?0:20;t=(C("icon","name","state","next")?s2:S1)+c1([...A?[V?A*24-4:44]:[],...C("portions")?[u1+o]:[],...C("feed")?[u1]:[]]);break}case"day":{let A=C("bowl","eaten","progress");t=(C("icon","name","state","next")?s2:S1)+c1([...A?[V?A*24-4:44]:[],...C("goal")?[28]:[],...r]);break}case"dial":{let A=(C("name")?40:S1)+c1([...C("state","next")?[20]:[],...C("portions")?[48]:[],...C("feed")?[u1]:[]]);t=A+(V?150:230),i=A+140;break}case"graph":t=(C("icon","name")?40:S1)+(C("eaten")?40:0)+c1([...C("graph")?[110]:[],...new Array(C("bowl","progress")+(C("state","next")?1:0)).fill(24),...r]);break}if(C("plan","meals")){let A=o=>o*V0+z5;i=(i??t)+A(2),t+=A(5)}let a=U5(t);return{columns:12,min_columns:6,rows:a,min_rows:i?U5(i):a}};var K5=t1`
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

    /* Header of the tile and the overview */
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
    .bare,
    .dial .content,
    .graph .content {
      flex: 1;
      min-height: 0;
      padding: 12px;
    }
    /* Height to spare, as in a popup, goes around the content, not into it. */
    .bare,
    .dial .content {
      justify-content: center;
    }
    :is(.tile, .overview).fixed-height:not(.has-day) {
      justify-content: center;
    }
    :is(.tile, .overview).fixed-height:not(.has-day) ha-tile-container {
      flex: 0 1 var(--natural-height);
    }
    .title,
    .header,
    .reading,
    .state-line {
      flex: none;
    }
    .has-day .content {
      justify-content: flex-start;
    }
    .plain .content {
      padding-inline: 0;
    }
    .content button,
    .portions > *:not(.legend),
    .feed {
      pointer-events: auto;
    }

    /* Portions and feed button */
    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .controls > * {
      flex: 1 1 130px;
      min-width: 0;
    }
    .overview .controls,
    .dial .controls {
      flex-direction: column;
      flex-wrap: nowrap;
    }
    .overview .controls > *,
    .dial .controls > * {
      flex: none;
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

    /* Overview */
    .metrics {
      display: flex;
      gap: 8px;
    }
    .metric {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      padding: 0 4px;
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      color: inherit;
      text-align: start;
      cursor: pointer;
      overflow: hidden;
      outline: none;
      --ha-ripple-color: var(--tile-color);
    }
    .metric:focus-visible,
    .row:focus-visible,
    .goal:focus-visible,
    .entry:focus-visible {
      box-shadow: 0 0 0 2px var(--tile-color);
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

    /* Daily plan */
    ha-card.has-day {
      --feeder-list-height: 240px;
    }
    .goal {
      padding: 0;
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      color: inherit;
      cursor: pointer;
      outline: none;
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
    /* Shares the height with the dial or the graph. */
    :is(.dial, .graph).fixed-height .entries {
      flex-basis: 140px;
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
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      color: inherit;
      text-align: start;
      cursor: pointer;
      outline: none;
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

    /* Dial */
    .title {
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

    /* Graph, with the header of the native sensor card */
    .header {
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
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      color: inherit;
      text-align: start;
      cursor: pointer;
      outline: none;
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

    /* Half a section wide. */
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
      .entries {
        grid-template-columns: auto auto 1fr;
        column-gap: 8px;
      }
      .entry .label {
        display: none;
      }
      .axis span:nth-child(even) {
        display: none;
      }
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

    /* Axis positions and rotations have no meaning of their own in RTL. */
    .bars,
    .axis {
      direction: ltr;
    }

    @media (prefers-reduced-motion: reduce) {
      .dispensing .icon {
        animation: none;
      }
      .bar,
      .fill,
      ha-card {
        transition: none;
      }
    }
  }
`;var U1="\u2014",L0=2e3,M0=["entities","devices","locale","localize","formatEntityState","formatEntityStateToParts","formatEntityName"],e0=async()=>{if(customElements.get("ha-form"))return;await window.loadCardHelpers?.(),await customElements.get("hui-tile-card")?.getConfigElement?.()},j5,q5,Y5,J5,X5,C3,H3,x,u2,S2,c2,h2,O2,g2,b=class extends(H3=B,C3=[U({attribute:!1})],X5=[U({attribute:!1})],J5=[Y()],Y5=[Y()],q5=[Y()],j5=[p5("ha-action-result")],H3){constructor(){super(...arguments);P(this,u2,Z(x,8,this)),Z(x,11,this);P(this,S2,Z(x,12,this)),Z(x,15,this);P(this,c2,Z(x,16,this)),Z(x,19,this);P(this,h2,Z(x,20,this)),Z(x,23,this);P(this,O2,Z(x,24,this)),Z(x,27,this);P(this,g2,Z(x,28,this)),Z(x,31,this);c(this,"_saving",Promise.resolve());c(this,"_hoursSource");c(this,"_cardAction",H=>{let{tap_action:V,hold_action:M,double_tap_action:e}=this._config;this._runAction(H,{tap_action:V,hold_action:M,double_tap_action:e})});c(this,"_iconAction",H=>{let V=this._config;if(H.stopPropagation(),H.detail.action==="tap"&&!N(V.icon_tap_action)){this._cardAction(H);return}this._runAction(H,{tap_action:V.icon_tap_action,hold_action:V.icon_hold_action,double_tap_action:V.icon_double_tap_action})});c(this,"_portionsChanged",H=>{H.stopPropagation(),H.detail.value!==void 0&&this._choose(Number(H.detail.value))});c(this,"_feed",H=>{H.stopPropagation();let V=this.hass,{feed:M}=f(V,this._config);if(!M||!this._result||this._result.busy)return;let{domain:e,service:r}=f5(M);D(this,"haptic","light"),this._result.run(this._saving.then(()=>V.callService(e,r,{},{entity_id:M})))})}static async getConfigElement(){return await e0(),document.createElement(l1)}static getStubConfig(H){let V=N1(H);return V?{layout:"tile",device:V}:{layout:"tile",entities:{}}}setConfig(H){if(!H)throw new Error("Invalid configuration");D1(H),this._config=H}getCardSize(){return this._config?Number(I1(this._config).rows):2}getGridOptions(){return this._config?I1(this._config):{}}shouldUpdate(H){if(H.size>1||!H.has("hass"))return!0;let V=H.get("hass"),{hass:M,_config:e}=this;return!V||!M||!e?!0:M0.some(r=>V[r]!==M[r])||H1(f(M,e)).some(r=>V.states[r]!==M.states[r])}willUpdate(){let{hass:H,_config:V}=this;if(!H||!V)return;let M=f(H,V);Number(l(H,M.portions)?.state)===this._chosen&&(this._chosen=void 0),g(V,"graph")&&this._updateHours(H,M)}_updateHours(H,V){let M=l(H,V.log),e=l(H,V.eaten),r=Array.isArray(M?.attributes.records)?M:e;if(r===this._hoursSource)return;this._hoursSource=r;let t=B5(r,H.config.time_zone);if(t||!r){this._hours=t;return}T5(H,r.entity_id).then(i=>{this._hoursSource===r&&(this._hours=i)},()=>{})}_text(H,V){return h(this.hass,H,V)}get _fixedHeight(){return this.layout==="grid"&&this._config.grid_options?.rows!=="auto"}_shows(H){return g(this._config,H)}_readFeeder(){let H=this.hass,V=this._config,M=f(H,V),e=l(H,x1(M));if(!e)return;let r=c5(H,M),t=!r&&S5(H,M),i=e.state==="unavailable";return{entities:M,main:e,name:H.formatEntityName(e,V.name??{type:"device"})||H.formatEntityName(e),alert:r,dispensing:t,unavailable:i,notice:r?.text??(t||i?H.formatEntityState(e):void 0),next:h5(H,l(H,M.next))}}render(){if(!this.hass||!this._config)return d;let H=this._readFeeder();if(!H)return this._renderMissing();let V=s(this._config),{alert:M,dispensing:e,unavailable:r}=H,{color:t}=this._config;return n`
      <ha-card
        role="group"
        aria-label=${H.name}
        class=${a2({[V]:!0,plain:this._config.appearance==="plain","fixed-height":this._fixedHeight,"has-day":this._shows("plan")||this._shows("meals"),alert:!!M,error:M?.severity==="error",dispensing:e,unavailable:r})}
        style=${m1({"--feeder-color":t?v5(t):void 0})}
      >
        ${["tile","overview","day"].includes(V)?this._renderTile(H):n`
                ${this._renderBackground(H)}
                ${V==="dial"?this._renderDial(H):this._renderGraph(H)}
              `}
      </ha-card>
    `}_renderMissing(){let H=this.hass,V=this._config,M=this._text("card.no_feeder");return H.config.state==="NOT_RUNNING"?M=H.localize("ui.panel.lovelace.warning.starting"):H1(f(H,V)).length?M=H.localize("ui.card.common.entity_not_found"):V.device&&!H.devices[V.device]&&(M=this._text("card.device_not_found")),n`<hui-warning>${M}</hui-warning>`}_runAction(H,V){let M=x1(f(this.hass,this._config));_5(this,{entity:M,...V},H.detail.action)}get _interactive(){let{tap_action:H,hold_action:V,double_tap_action:M}=this._config;return!H||[H,V,M].some(N)}get _gestures(){return{hasHold:N(this._config.hold_action),hasDoubleClick:N(this._config.double_tap_action)}}_moreInfo(H){return V=>{V.stopPropagation(),R5(this,H)}}_renderBackground({name:H}){return this._interactive?n`
      <div
        class="background"
        role="button"
        tabindex="0"
        aria-label=${H}
        @action=${this._cardAction}
        ${F5(this._gestures)}
      >
        <ha-ripple></ha-ripple>
      </div>
    `:d}_reading(H,{entities:V}){let M=l(this.hass,V[H]);if(!(!M||!this._shows(H)))return{stateObj:M,text:y(M)?this.hass.formatEntityState(M):U1}}_parts(H){if(!y(H))return{value:U1};let V=this.hass.formatEntityStateToParts(H),M=e=>V.filter(r=>r.type===e).map(r=>r.value).join("");return{value:M("value"),unit:M("unit")||void 0}}_goal({entities:H}){let V=l(this.hass,H.goal);return this._shows("goal")&&v2(V)?V:void 0}_eatenOfGoal(H,V){let M=y(H)?this._goal(V):void 0;if(!M)return this.hass.formatEntityState(H);let e=H.attributes.unit_of_measurement===M.attributes.unit_of_measurement;return this._text("card.of_goal",{value:e?this._parts(H).value:this.hass.formatEntityState(H),goal:this.hass.formatEntityState(M)})}_eatenLabel(H){let V=this._goal(H);return V?this._text("label.eaten_of",{goal:this.hass.formatEntityState(V)}):this._text("label.eaten")}_dialValue({entities:H}){let V=this.hass,M=this._config.dial_value==="progress"?void 0:x2(l(V,H.eaten),l(V,H.goal));if(M!==void 0)return{label:this._text("label.goal"),text:this._text("card.goal_percent",{value:l2(V,M)}),value:M};let e=this._text("label.progress"),r=l(V,H.progress);return y(r)?{label:e,text:`${e} ${V.formatEntityState(r)}`,value:Number(r.state)}:{label:e,text:`${e} ${U1}`}}_statusLine({notice:H,next:V,main:M,entities:e}){return H&&this._shows("state")?H:V&&this._shows("next")?this._text("card.next_feeding",{time:V}):this._shows("state")&&e.status?this.hass.formatEntityState(M):void 0}_tileLine(H){let{notice:V,next:M,unavailable:e}=H,r=[];if(V&&this._shows("state")&&r.push(V),!e){let t=[["bowl","card.in_bowl"],["eaten","card.eaten_today"],["progress","card.progress"]];for(let[i,a]of t){let A=this._reading(i,H);if(!A)continue;let o=i==="eaten"&&y(A.stateObj)?this._eatenOfGoal(A.stateObj,H):A.text;r.push(this._text(a,{value:o}))}M&&this._shows("next")&&r.push(this._text("card.next_feeding",{time:M}))}return r.length?r.join(" \xB7 "):this._statusLine(H)}_bowlIcon(H){return!H||this._isOurs(H)?void 0:this.hass.entities[H.entity_id]?.icon??H.attributes.icon??"mdi:bowl-mix"}_renderIcon({entities:H,main:V,alert:M,dispensing:e}){let r=M||e,t=l(this.hass,H.bowl)??V;return n`
      <ha-state-icon
        slot="icon"
        class="icon"
        .icon=${r?void 0:this._config.icon??this._bowlIcon(t)}
        .stateObj=${M?.stateObj??(e?V:t)}
      ></ha-state-icon>
    `}_portions({entities:H}){if(!this._shows("portions"))return;let V=O5(l(this.hass,H.portions));return V&&{...V,value:this._chosen??V.value}}_isOurs(H){return this.hass.entities[H.entity_id]?.platform===E}_grams({stateObj:H,value:V}){return this._isOurs(H)?this._text("card.grams",{grams:V*u5}):void 0}_portionsUnit({stateObj:H,value:V}){return this._isOurs(H)?this._text(V===1?"card.portion":"card.portions_unit"):this._parts(H).unit}_choose(H){let V=this.hass,{portions:M}=f(V,this._config);if(!M)return;this._chosen=H;let e=V.callService(n2(M),"set_value",{value:H},{entity_id:M});this._saving=e,e.then(()=>window.setTimeout(()=>this._forgetChosen(e),L0),()=>this._forgetChosen(e))}_forgetChosen(H){this._saving===H&&(this._chosen=void 0,this._saving=Promise.resolve())}_step(H,V){return()=>{let{value:M,min:e,max:r,step:t}=H;D(this,"haptic","light"),this._choose(Math.min(r,Math.max(e,M+V*t)))}}_renderPortions(H){let V=this._portions(H);if(!V)return d;let{value:M,min:e,max:r,step:t,stateObj:i}=V,a=F(this._config),A=s(this._config),o=i.state==="unavailable",m=this._text("card.portions");if(a==="buttons"&&A==="dial")return this._renderStepper(V,o);let p=this._portionsUnit(V),k=[M,p].filter(Boolean).join(" "),L1=this._grams(V);return n`
      <div class="portions">
        ${a!=="buttons"&&(A==="overview"||A==="dial")?n`
                <div class="legend">
                  <span>${m}</span>
                  <span>${(a==="slider"?[k,L1]:[L1]).filter(Boolean).join(" \xB7 ")}</span>
                </div>
              `:d}
        ${a==="buttons"?n`
                <ha-control-number-buttons
                  .label=${m}
                  .value=${M}
                  .min=${e}
                  .max=${r}
                  .step=${t}
                  .unit=${p}
                  .locale=${this.hass.locale}
                  .disabled=${o}
                  @value-changed=${this._portionsChanged}
                ></ha-control-number-buttons>
              `:a==="slider"?n`
                  <ha-control-slider
                    show-handle
                    .label=${m}
                    .value=${M}
                    .min=${e}
                    .max=${r}
                    .step=${t}
                    .unit=${p}
                    .locale=${this.hass.locale}
                    .disabled=${o}
                    @value-changed=${this._portionsChanged}
                  ></ha-control-slider>
                `:n`
                  <ha-control-select
                    .label=${m}
                    .value=${String(M)}
                    .options=${g5(V).map(O1=>({value:String(O1),label:String(O1)}))}
                    .disabled=${o}
                    @value-changed=${this._portionsChanged}
                  ></ha-control-select>
                `}
      </div>
    `}_renderStepper(H,V){let{value:M,min:e,max:r}=H,t=a=>n`
      <ha-outlined-icon-button
        .label=${this.hass.localize(`ui.components.number-buttons.${a>0?"increment":"decrement"}`)}
        .disabled=${V||(a>0?M>=r:M<=e)}
        @click=${this._step(H,a)}
      >
        <ha-svg-icon .path=${a>0?Q2:I2}></ha-svg-icon>
      </ha-outlined-icon-button>
    `,i=this._grams(H);return n`
      <div class="portions">
        <div class="stepper">
          ${t(-1)}
          <div class="amount" aria-live="polite">
            ${M} ${this._portionsUnit(H)}
            ${i?n`<small>${i}</small>`:d}
          </div>
          ${t(1)}
        </div>
      </div>
    `}_renderFeed(H){let V=l(this.hass,H.entities.feed);if(!V||!this._shows("feed"))return d;let M=this._config.action_name||this._text("card.feed"),e=F(this._config)==="slider"&&["tile","graph","day"].includes(s(this._config))?this._portions(H):void 0;return n`
      <ha-control-button
        class="feed"
        .disabled=${V.state==="unavailable"||H.dispensing}
        @click=${this._feed}
      >
        <ha-action-result>
          <span class="label">
            <ha-state-icon .stateObj=${V}></ha-state-icon>
            ${M}${e?` (${e.value})`:d}
          </span>
        </ha-action-result>
      </ha-control-button>
    `}_renderControls(H){let V=this._renderPortions(H),M=this._renderFeed(H);return V===d&&M===d?d:n`<div class="controls">${V}${M}</div>`}_renderTile(H){let V=this._config,M=s(V),e=M==="tile"?this._tileLine(H):this._statusLine(H),r=this._shows("name")?H.name:void 0,t=this._shows("icon"),i=n`
      ${M==="tile"?d:this._renderMetrics(H)}
      ${M==="day"?this._renderGoal(H):d}
      ${this._renderDay(H)} ${this._renderControls(H)}
    `;return!t&&!r&&!e?n`<div class="content bare">${i}</div>`:n`
      <ha-tile-container
        style=${`--natural-height:${Q5(I1(V).rows)}px`}
        .fixedInfoHeight=${this._fixedHeight}
        .interactive=${this._interactive}
        .actionHandlerOptions=${this._gestures}
        @action=${this._cardAction}
      >
        ${t?n`
                <ha-tile-icon
                  slot="icon"
                  .interactive=${!V.icon_tap_action||[V.icon_tap_action,V.icon_hold_action,V.icon_double_tap_action].some(N)}
                  .accessibleLabel=${H.name}
                  .actionHandlerOptions=${{hasHold:N(V.icon_hold_action),hasDoubleClick:N(V.icon_double_tap_action)}}
                  @action=${this._iconAction}
                >
                  ${this._renderIcon(H)}
                  ${H.alert?n`
                          <ha-tile-badge>
                            <ha-svg-icon
                              .path=${N2}
                            ></ha-svg-icon>
                          </ha-tile-badge>
                        `:d}
                </ha-tile-icon>
              `:d}
        <ha-tile-info slot="info">
          ${r?n`<span slot="primary">${r}</span>`:d}
          ${e?n`<span slot="secondary">${e}</span>`:d}
        </ha-tile-info>
        <div slot="features" class="content">${i}</div>
      </ha-tile-container>
    `}_renderGoal(H){let V=this._goal(H),M=x2(l(this.hass,H.entities.eaten),V);if(!V||M===void 0)return d;let e=l2(this.hass,M);return n`
      <button
        type="button"
        class="goal"
        @click=${this._moreInfo(V.entity_id)}
      >
        <span class="legend">
          <span>${this._text("label.goal")}</span>
          <span>
            ${this._text("card.percent_of_goal",{value:e,goal:this.hass.formatEntityState(V)})}
          </span>
        </span>
        <span class="track">
          <span
            class="fill"
            style=${m1({width:`${Math.min(100,M)}%`})}
          ></span>
        </span>
      </button>
    `}_renderDay({entities:H}){let V=this._shows("plan"),M=this._shows("meals");if(!V&&!M)return d;let e=this.hass,r=w5(e,H,{plan:V,meals:M});return r.length?n`
      <div class="entries" style=${`--entries:${r.length}`}>
        ${r.map(({kind:t,time:i,label:a,portions:A,grams:o,stateObj:m})=>{let p=o!==void 0?`${o} g`:A?`${A} ${this._text(A===1?"card.portion":"card.portions_unit")}`:"";return n`
            <button
              type="button"
              class="entry ${t}"
              title=${this._text(a)}
              @click=${this._moreInfo(m.entity_id)}
            >
              <span class="time">${Z1(e,i)}</span>
              <ha-svg-icon .path=${y5[t]}></ha-svg-icon>
              <span class="label">${this._text(a)}</span>
              <span class="value">${p}</span>
            </button>
          `})}
      </div>
    `:n`<p class="empty">${this._text("card.no_records")}</p>`}_renderMetrics(H){let V=["bowl","eaten","progress"].flatMap(e=>{let r=this._reading(e,H);return r?[{element:e,...r}]:[]});if(!V.length)return d;let M=s(this._config);return n`
      <div class="metrics">
        ${V.map(({element:e,stateObj:r,text:t})=>n`
            <button
              type="button"
              class="metric ${e}"
              @click=${this._moreInfo(r.entity_id)}
            >
              <span class="value">${t}</span>
              <span class="label">
                ${e==="eaten"&&M==="overview"?this._eatenLabel(H):this._text(`label.${e}`)}
              </span>
              <ha-ripple></ha-ripple>
            </button>
          `)}
      </div>
    `}_renderBigNumber(H){let V=Number(H.state);return y(H)&&!isNaN(V)?n`
          <ha-big-number
            .value=${V}
            .unit=${H.attributes.unit_of_measurement}
            .formatOptions=${{maximumFractionDigits:0}}
          ></ha-big-number>
        `:n`<p>${U1}</p>`}_renderDial(H){let V=this._reading("bowl",H),M=this._reading("eaten",H),e=this._dialValue(H),r=M??V,t=this._statusLine(H);return n`
      <div class="content">
        ${this._shows("name")?n`<p class="title">${H.name}</p>`:d}
        <div class="gauge-area">
          <div class="gauge">
            <ha-control-circular-slider
              readonly
              .label=${e.label}
              .value=${e.value&&Math.min(100,e.value)}
              .min=${0}
              .max=${100}
            ></ha-control-circular-slider>
            <div class="info">
              ${r?n`
                      <p class="primary">
                        ${M?this._eatenLabel(H):this._text("label.bowl")}
                      </p>
                      ${this._renderBigNumber(r.stateObj)}
                    `:d}
              ${M&&V?n`
                      <p class="secondary">
                        <ha-state-icon
                          .icon=${this._bowlIcon(V.stateObj)}
                          .stateObj=${V.stateObj}
                        ></ha-state-icon>
                        ${this._text("card.in_bowl",{value:V.text})}
                      </p>
                    `:d}
            </div>
            ${this._shows("progress")?n`<div class="foot">${e.text}</div>`:d}
          </div>
        </div>
        ${t?n`<p class="state-line">${t}</p>`:d}
        ${this._renderDay(H)} ${this._renderControls(H)}
      </div>
    `}_renderGraph(H){let V=this._reading("eaten",H),M=V&&this._parts(V.stateObj),e=this._goal(H),r=this._shows("icon"),t=this._shows("name");return n`
      <div class="content">
        ${r||t?n`
                <div class="header">
                  ${t?n`<span class="name">${H.name}</span>`:d}
                  ${r?this._renderIcon(H):d}
                </div>
              `:d}
        ${M?n`
                <div class="reading">
                  ${M.value}
                  <span class="unit">
                    ${this._text("card.eaten_today",{value:e?this._text("card.of_goal",{value:"",goal:this.hass.formatEntityState(e)}).trim():M.unit??""}).trim()}
                  </span>
                </div>
              `:d}
        ${this._shows("graph")?this._renderChart(M?.unit??"g"):d}
        ${this._renderRows(H)} ${this._renderDay(H)}
        ${this._renderControls(H)}
      </div>
    `}_renderChart(H){let V=this.hass,M=this._hours??[],e=Math.max(...M,1);return n`
      <div class="chart">
        <div class="bars" role="img" aria-label=${this._text("label.eaten")}>
          ${M.map((r,t)=>n`
              <div
                class="bar"
                style=${m1({height:`${r/e*100}%`})}
                title=${`${p2(V,t)}: ${Math.round(r)} ${H}`}
              ></div>
            `)}
        </div>
        <div class="axis" aria-hidden="true">
          ${[0,6,12,18].map(r=>n`
              <span style=${m1({left:`${r/24*100}%`})}
                >${p2(V,r)}</span
              >
            `)}
        </div>
      </div>
    `}_renderRows(H){let V=this.hass,{entities:M,notice:e,next:r,alert:t}=H,i=[];for(let o of["bowl","progress"]){let m=this._reading(o,H);m&&i.push({...m,label:this._text(`label.${o}`),icon:o==="bowl"?this._bowlIcon(m.stateObj):void 0})}let a=l(V,M.next),A=!!(r&&a&&this._shows("next"));if(this._shows("state")&&(e||!A)){let o=t?.stateObj??l(V,M.status);o&&i.push({stateObj:o,label:this._text("label.state"),text:e??V.formatEntityState(o),alert:!!t})}else A&&i.push({stateObj:a,label:this._text("label.next"),text:r});return i.length?n`
      <div class="rows">
        ${i.map(o=>n`
            <button
              type="button"
              class=${a2({row:!0,alert:!!o.alert})}
              @click=${this._moreInfo(o.stateObj.entity_id)}
            >
              <ha-state-icon
                .icon=${o.icon}
                .stateObj=${o.stateObj}
              ></ha-state-icon>
              <span class="label">${o.label}</span>
              <span class="value">${o.text}</span>
            </button>
          `)}
      </div>
    `:d}};x=g1(H3),u2=new WeakMap,S2=new WeakMap,c2=new WeakMap,h2=new WeakMap,O2=new WeakMap,g2=new WeakMap,w(x,4,"hass",C3,b,u2),w(x,4,"layout",X5,b,S2),w(x,4,"_config",J5,b,c2),w(x,4,"_chosen",Y5,b,h2),w(x,4,"_hours",q5,b,O2),w(x,4,"_result",j5,b,g2),e1(x,b),c(b,"styles",K5);customElements.get(C1)||customElements.define(C1,b);var v=(L,C,H,V,M,e=Math.min(H,V)/2)=>`<rect x="${L}" y="${C}" width="${H}" height="${V}" rx="${e}" fill="INK" fill-opacity="${M}"/>`,V3=v(8,8,12,12,.32)+v(24,9,28,4,.32)+v(24,16,42,3,.12),L3=(L,C)=>`<path d="${L}" fill="none" stroke="INK" stroke-opacity="${C}" stroke-width="4" stroke-linecap="round"/>`,r0=[6,12,3,18,9,14,5,10],t0={tile:V3+v(8,42,37,10,.12,3)+v(49,42,37,10,.32,3),overview:V3+[8,36,64].map(L=>v(L,25,18,5,.32)).join("")+[8,27.5,47,66.5].map(L=>v(L,35,17.5,8,.12,2)).join("")+v(8,46,78,8,.32,3),dial:L3("M34.3 38.7 A18 18 0 1 1 59.7 38.7",.12)+L3("M34.3 38.7 A18 18 0 0 1 47 8",.32)+v(39,23,16,6,.32)+v(8,46,78,8,.32,3),graph:v(8,8,26,5,.32)+r0.map((L,C)=>v(8+C*10,40-L,8,L,.32,1.5)).join("")+v(8,46,37,8,.12,3)+v(49,46,37,8,.32,3),day:v(8,8,26,5,.32)+v(8,17,78,4,.12)+v(8,17,52,4,.32)+[27,36,45].map((L,C)=>v(8,L,6,6,C?.32:.12)+v(18,L+1.5,34,3,.12)+v(72,L+1.5,14,3,.12)).join("")},M3=(L,C)=>{let[H,V,M]=C?["#1C1C1C","white",.24]:["white","black",.12],e=t0[L].replaceAll("INK",V).replace(/opacity="0\.(\d+)"/g,(r,t)=>C?`opacity="${t==="12"?.24:.48}"`:`opacity="0.${t}"`);return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="94" height="60" viewBox="0 0 94 60" fill="none"><rect width="94" height="60" rx="8" fill="${H}"/><rect x="0.5" y="0.5" width="93" height="59" rx="7.5" stroke="${V}" stroke-opacity="${M}"/>${e}</svg>`)}`},e3=L=>({src:M3(L,!1),src_dark:M3(L,!0)});var G1=L=>!L.device&&L.entities?"entities":"device",t3=L=>E1(s(L)).filter(C=>g(L,C)),y2=(L,C)=>{let H=f(L,C),V=x1(H);return{...C,source:G1(C),layout:s(C),appearance:C.appearance??"card",dial_value:C.dial_value??"goal",portions_control:F(C),displayed_elements:t3(C),...V?{entity:V,icon_entity:H.bowl??V}:{}}},i0=L=>L==null||L===""||Array.isArray(L)&&!L.length,f2=L=>Object.fromEntries(Object.entries(L).filter(([,C])=>!i0(C))),o0=(L,C,H)=>{let{device:V,entities:M,goal_entity:e,...r}=C;if(H==="entities")return{...r,entities:f(L,{...r,device:V,goal_entity:e})};let t=H1(M??{}).map(a=>v1(L,a)).find(Boolean)??N1(L);if(!t)return r;let i=M?.goal;return{...r,device:t,...i&&!v1(L,i)?{goal_entity:i}:{}}},a0=["type","layout","device","entities","goal_entity","name","icon","color","appearance"],A0=L=>({...Object.fromEntries(a0.flatMap(C=>C in L?[[C,L[C]]]:[])),...L}),i3=(L,C,H)=>{let{source:V,displayed_elements:M,...e}=H;delete e.entity,delete e.icon_entity;let r=f2(e);r.entities&&(r.entities=f2(r.entities)),V!==G1(C)&&(r=o0(L,r,V));let t=s(r),i=t3(C);if(t===s(C))for(let a of E1(t)){let A=M.includes(a);A!==i.includes(a)&&(A===d2(t,a)?delete r[`show_${a}`]:r[`show_${a}`]=A)}return H.portions_control===F(C)?r.portions_control=C.portions_control:H.portions_control===F({...r,portions_control:void 0})&&delete r.portions_control,r.appearance==="card"&&delete r.appearance,r.dial_value==="goal"&&delete r.dial_value,t==="tile"&&!C.layout&&delete r.layout,A0(f2(r))},h1=["sensor","number","input_number"],d0=[["status",{filter:{domain:["sensor","binary_sensor"]}}],["bowl",{filter:{domain:h1}}],["eaten",{filter:{domain:h1}}],["goal",{filter:{domain:h1}}],["progress",{filter:{domain:h1}}],["next",{filter:[{domain:"calendar"},{domain:"sensor",device_class:"timestamp"}]}],["log",{filter:{domain:"sensor"}}],["plan",{filter:{domain:"sensor"}}],["portions",{filter:{domain:["number","input_number"]}}],["feed",{filter:{domain:["button","input_button","script","scene"]}}],["problems",{multiple:!0,filter:{domain:"binary_sensor"}}]],n0={entity_id:"entity",area_id:"area"},V1=(L,C)=>({name:L,selector:{ui_action:{default_action:C}},context:n0}),r3=L=>({src:`/static/images/form/${L}.svg`,src_dark:`/static/images/form/${L}_dark.svg`}),p0={buttons:"feature_style_buttons",select:"feature_style_segments",slider:"feature_style_slider"},m0={card:"markdown_card",plain:"markdown_text_only"},o3=(L,C)=>{let H=t=>h(L,t),V=s(C),M=["tile","overview","day"].includes(V),e=g(C,"goal")||V==="dial"&&C.dial_value!=="progress",r=[...g(C,"portions")?[{name:"portions_control",required:!0,selector:{select:{mode:"box",options:T1.map(t=>({value:t,label:H(`editor.portions_control.${t}`),image:r3(p0[t])}))}}}]:[],...g(C,"feed")?[{name:"action_name",selector:{text:{}}}]:[]];return[{name:"source",required:!0,selector:{button_toggle:{options:["device","entities"].map(t=>({value:t,label:H(`editor.source.${t}`)}))}}},G1(C)==="device"?{name:"device",selector:{device:{filter:{integration:E}}}}:{name:"entities",type:"expandable",expanded:!0,iconPath:K2,schema:d0.map(([t,i])=>({name:t,selector:{entity:i}}))},{name:"layout",required:!0,selector:{select:{mode:"box",box_max_columns:2,options:X.map(t=>({value:t,label:H(`editor.layout.${t}`),image:e3(t)}))}}},{name:"content",type:"expandable",flatten:!0,iconPath:j2,schema:[{name:"name",selector:{entity_name:{default_name:{type:"device"}}},context:{entity:"entity"}},{name:"displayed_elements",selector:{select:{mode:"list",multiple:!0,options:E1(V).map(t=>({value:t,label:H(`editor.element.${t}`)}))}}},...V==="dial"?[{name:"dial_value",required:!0,selector:{button_toggle:{options:F1.map(t=>({value:t,label:H(`editor.dial_value.${t}`)}))}}}]:[],...e&&G1(C)==="device"?[{name:"goal_entity",selector:{entity:{filter:{domain:h1}}}}]:[]]},{name:"style",type:"expandable",flatten:!0,iconPath:G2,schema:[{name:"",type:"grid",schema:[...g(C,"icon")?[{name:"icon",selector:{icon:{}},context:{icon_entity:"icon_entity"}}]:[],{name:"color",selector:{ui_color:{default_color:"primary"}}}]},{name:"appearance",required:!0,selector:{select:{mode:"box",options:_1.map(t=>({value:t,label:H(`editor.appearance.${t}`),image:r3(m0[t])}))}}}]},...r.length?[{name:"controls",type:"expandable",flatten:!0,iconPath:$2,schema:r}]:[],{name:"interactions",type:"expandable",flatten:!0,iconPath:W2,schema:[V1("tap_action","more-info"),...M?[{name:"",type:"divider"},V1("icon_tap_action","more-info")]:[],{name:"",type:"optional_actions",flatten:!0,schema:[V1("hold_action","none"),...M?[V1("icon_hold_action","none")]:[],V1("double_tap_action","none"),...M?[V1("icon_double_tap_action","none")]:[]]}]}]},l0={name:"generic.name",icon:"generic.icon",color:"tile.color",content:"generic.content",interactions:"generic.interactions",tap_action:"generic.tap_action",hold_action:"generic.hold_action",double_tap_action:"generic.double_tap_action",icon_tap_action:"tile.icon_tap_action",icon_hold_action:"tile.icon_hold_action",icon_double_tap_action:"tile.icon_double_tap_action"},a3=L=>L?.includes("entities")??!1,A3=(L,C,H)=>{if(!C)return"";if(a3(H))return h(L,`editor.entities.${C}`);let V=l0[C];return V?L.localize(`ui.panel.lovelace.editor.card.${V}`):h(L,`editor.${C}`)},v0=new Set(["goal","next","log","plan","problems"]),d3=(L,C,H)=>a3(H)&&v0.has(C)?h(L,`editor.entities.${C}_helper`):C==="goal_entity"?h(L,"editor.goal_entity_helper"):void 0;var n3,p3,m3,z,b2,k2,Q=class extends(m3=B,p3=[U({attribute:!1})],n3=[Y()],m3){constructor(){super(...arguments);P(this,b2,Z(z,8,this)),Z(z,11,this);P(this,k2,Z(z,12,this)),Z(z,15,this);c(this,"_schema");c(this,"_label",({name:H},V,M)=>A3(this.hass,H,M?.path));c(this,"_helper",({name:H},V)=>d3(this.hass,H,V?.path))}setConfig(H){D1(H),this._config=H}render(){return!this.hass||!this._config?d:n`
      <ha-form
        .hass=${this.hass}
        .data=${y2(this.hass,this._config)}
        .schema=${this._getSchema(this.hass,this._config)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_getSchema(H,V){let{source:M,layout:e,displayed_elements:r}=y2(H,V),t=JSON.stringify([H.language,M,e,r]);return this._schema?.key!==t&&(this._schema={key:t,value:o3(H,V)}),this._schema.value}_valueChanged(H){H.stopPropagation(),!(!this.hass||!this._config)&&D(this,"config-changed",{config:i3(this.hass,this._config,H.detail.value)})}};z=g1(m3),b2=new WeakMap,k2=new WeakMap,w(z,4,"hass",p3,Q,b2),w(z,4,"_config",n3,Q,k2),e1(z,Q),c(Q,"styles",t1`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `);customElements.get(l1)||customElements.define(l1,Q);var z1=C1;window.customCards=window.customCards??[];window.customCards.some(L=>L.type===z1)||window.customCards.push({type:z1,get name(){return h(void 0,"card.name")},get description(){return h(void 0,"card.description")},preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/blob/main/docs/card.md",getEntitySuggestion:(L,C)=>{let H=v1(L,C);return H?X.map(V=>({label:h(L,`editor.layout.${V}`),config:{type:`custom:${z1}`,layout:V,device:H}})):null}});window.loadCardHelpers?.();console.info(`%c ${z1} %c 0.0.7 `,"color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");
