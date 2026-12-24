var K5=Object.create;var $1=Object.defineProperty;var j5=Object.getOwnPropertyDescriptor;var g2=(L,C)=>(C=Symbol[L])?C:Symbol.for("Symbol."+L),K=L=>{throw TypeError(L)};var k2=(L,C,H)=>C in L?$1(L,C,{enumerable:!0,configurable:!0,writable:!0,value:H}):L[C]=H;var h2=(L,C)=>$1(L,"name",{value:C,configurable:!0});var s1=L=>[,,,K5(L?.[g2("metadata")]??null)],y2=["class","method","getter","setter","accessor","field","value","get","set"],M1=L=>L!==void 0&&typeof L!="function"?K("Function expected"):L,q5=(L,C,H,V,M)=>({kind:y2[L],name:C,metadata:V,addInitializer:r=>H._?K("Already initialized"):M.push(M1(r||null))}),r1=(L,C)=>k2(C,g2("metadata"),L[3]),v=(L,C,H,V)=>{for(var M=0,r=L[C>>1],e=r&&r.length;M<e;M++)C&1?r[M].call(H):V=r[M].call(H,V);return V},y=(L,C,H,V,M,r)=>{var e,t,i,A,p,o=C&7,n=!!(C&8),m=!!(C&16),k=o>3?L.length+1:o?n?1:2:0,L1=y2[o+5],_1=o>3&&(L[k-1]=[]),Z1=L[k]||(L[k]=[]),h=o&&(!m&&!n&&(M=M.prototype),o<5&&(o>3||!m)&&j5(o<4?M:{get[H](){return O2(this,r)},set[H](S){return f2(this,r,S)}},H));o?m&&o<4&&h2(r,(o>2?"set ":o>1?"get ":"")+H):h2(M,H);for(var D1=V.length-1;D1>=0;D1--)A=q5(o,H,i={},L[3],Z1),o&&(A.static=n,A.private=m,p=A.access={has:m?S=>Y5(M,S):S=>H in S},o^3&&(p.get=m?S=>(o^1?O2:J5)(S,M,o^4?r:h.get):S=>S[H]),o>2&&(p.set=m?(S,N1)=>f2(S,M,N1,o^4?r:h.set):(S,N1)=>S[H]=N1)),t=(0,V[D1])(o?o<4?m?r:h[L1]:o>4?void 0:{get:h.get,set:h.set}:M,A),i._=1,o^4||t===void 0?M1(t)&&(o>4?_1.unshift(t):o?m?r=t:h[L1]=t:M=t):typeof t!="object"||t===null?K("Object expected"):(M1(e=t.get)&&(h.get=e),M1(e=t.set)&&(h.set=e),M1(e=t.init)&&_1.unshift(e));return o||r1(L,M),h&&$1(M,H,h),m?o^4?r:h:M},c=(L,C,H)=>k2(L,typeof C!="symbol"?C+"":C,H),W1=(L,C,H)=>C.has(L)||K("Cannot "+H),Y5=(L,C)=>Object(C)!==C?K('Cannot use the "in" operator on this value'):L.has(C),O2=(L,C,H)=>(W1(L,C,"read from private field"),H?H.call(L):C.get(L)),b=(L,C,H)=>C.has(L)?K("Cannot add the same private member more than once"):C instanceof WeakSet?C.add(L):C.set(L,H),f2=(L,C,H,V)=>(W1(L,C,"write to private field"),V?V.call(L,H):C.set(L,H),H),J5=(L,C,H)=>(W1(L,C,"access private method"),H);var b2="M10 3H14V14H10V3M10 21V17H14V21H10Z";var w2="M15 5H18L16.5 7L15 5M5 2H19C20.11 2 21 2.9 21 4V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V4C3 2.9 3.9 2 5 2M5 4V8H19V4H5M5 20H19V10H5V20M7 12H17V14H7V12M7 16H17V18H7V16Z";var B2="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";var P2="M19,13H5V11H19V13Z";var T2="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var F2="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var R2="M11,13.5V21.5H3V13.5H11M12,2L17.5,11H6.5L12,2M17.5,13C20,13 22,15 22,17.5C22,20 20,22 17.5,22C15,22 13,20 13,17.5C13,15 15,13 17.5,13Z";var E2="M4,9H20V11H4V9M4,13H14V15H4V13Z";var u1=globalThis,S1=u1.ShadowRoot&&(u1.ShadyCSS===void 0||u1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,I1=Symbol(),_2=new WeakMap,e1=class{constructor(C,H,V){if(this._$cssResult$=!0,V!==I1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=H}get styleSheet(){let C=this.o,H=this.t;if(S1&&C===void 0){let V=H!==void 0&&H.length===1;V&&(C=_2.get(H)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),V&&_2.set(H,C))}return C}toString(){return this.cssText}},D2=L=>new e1(typeof L=="string"?L:L+"",void 0,I1),t1=(L,...C)=>{let H=L.length===1?L[0]:C.reduce((V,M,r)=>V+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+L[r+1],L[0]);return new e1(H,L,I1)},N2=(L,C)=>{if(S1)L.adoptedStyleSheets=C.map(H=>H instanceof CSSStyleSheet?H:H.styleSheet);else for(let H of C){let V=document.createElement("style"),M=u1.litNonce;M!==void 0&&V.setAttribute("nonce",M),V.textContent=H.cssText,L.appendChild(V)}},U1=S1?L=>L:L=>L instanceof CSSStyleSheet?(C=>{let H="";for(let V of C.cssRules)H+=V.cssText;return D2(H)})(L):L;var{is:X5,defineProperty:C3,getOwnPropertyDescriptor:H3,getOwnPropertyNames:V3,getOwnPropertySymbols:L3,getPrototypeOf:M3}=Object,c1=globalThis,$2=c1.trustedTypes,r3=$2?$2.emptyScript:"",e3=c1.reactiveElementPolyfillSupport,i1=(L,C)=>L,o1={toAttribute(L,C){switch(C){case Boolean:L=L?r3:null;break;case Object:case Array:L=L==null?L:JSON.stringify(L)}return L},fromAttribute(L,C){let H=L;switch(C){case Boolean:H=L!==null;break;case Number:H=L===null?null:Number(L);break;case Object:case Array:try{H=JSON.parse(L)}catch{H=null}}return H}},h1=(L,C)=>!X5(L,C),W2={attribute:!0,type:String,converter:o1,reflect:!1,useDefault:!1,hasChanged:h1};Symbol.metadata??=Symbol("metadata"),c1.litPropertyMetadata??=new WeakMap;var P=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,H=W2){if(H.state&&(H.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((H=Object.create(H)).wrapped=!0),this.elementProperties.set(C,H),!H.noAccessor){let V=Symbol(),M=this.getPropertyDescriptor(C,V,H);M!==void 0&&C3(this.prototype,C,M)}}static getPropertyDescriptor(C,H,V){let{get:M,set:r}=H3(this.prototype,C)??{get(){return this[H]},set(e){this[H]=e}};return{get:M,set(e){let t=M?.call(this);r?.call(this,e),this.requestUpdate(C,t,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??W2}static _$Ei(){if(this.hasOwnProperty(i1("elementProperties")))return;let C=M3(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(i1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(i1("properties"))){let H=this.properties,V=[...V3(H),...L3(H)];for(let M of V)this.createProperty(M,H[M])}let C=this[Symbol.metadata];if(C!==null){let H=litPropertyMetadata.get(C);if(H!==void 0)for(let[V,M]of H)this.elementProperties.set(V,M)}this._$Eh=new Map;for(let[H,V]of this.elementProperties){let M=this._$Eu(H,V);M!==void 0&&this._$Eh.set(M,H)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let H=[];if(Array.isArray(C)){let V=new Set(C.flat(1/0).reverse());for(let M of V)H.unshift(U1(M))}else C!==void 0&&H.push(U1(C));return H}static _$Eu(C,H){let V=H.attribute;return V===!1?void 0:typeof V=="string"?V:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,H=this.constructor.elementProperties;for(let V of H.keys())this.hasOwnProperty(V)&&(C.set(V,this[V]),delete this[V]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return N2(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,H,V){this._$AK(C,V)}_$ET(C,H){let V=this.constructor.elementProperties.get(C),M=this.constructor._$Eu(C,V);if(M!==void 0&&V.reflect===!0){let r=(V.converter?.toAttribute!==void 0?V.converter:o1).toAttribute(H,V.type);this._$Em=C,r==null?this.removeAttribute(M):this.setAttribute(M,r),this._$Em=null}}_$AK(C,H){let V=this.constructor,M=V._$Eh.get(C);if(M!==void 0&&this._$Em!==M){let r=V.getPropertyOptions(M),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:o1;this._$Em=M;let t=e.fromAttribute(H,r.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(C,H,V,M=!1,r){if(C!==void 0){let e=this.constructor;if(M===!1&&(r=this[C]),V??=e.getPropertyOptions(C),!((V.hasChanged??h1)(r,H)||V.useDefault&&V.reflect&&r===this._$Ej?.get(C)&&!this.hasAttribute(e._$Eu(C,V))))return;this.C(C,H,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,H,{useDefault:V,reflect:M,wrapped:r},e){V&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,e??H??this[C]),r!==!0||e!==void 0)||(this._$AL.has(C)||(this.hasUpdated||V||(H=void 0),this._$AL.set(C,H)),M===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(H){Promise.reject(H)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,r]of this._$Ep)this[M]=r;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[M,r]of V){let{wrapped:e}=r,t=this[M];e!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,r,t)}}let C=!1,H=this._$AL;try{C=this.shouldUpdate(H),C?(this.willUpdate(H),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(H)):this._$EM()}catch(V){throw C=!1,this._$EM(),V}C&&this._$AE(H)}willUpdate(C){}_$AE(C){this._$EO?.forEach(H=>H.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(H=>this._$ET(H,this[H])),this._$EM()}updated(C){}firstUpdated(C){}};P.elementStyles=[],P.shadowRootOptions={mode:"open"},P[i1("elementProperties")]=new Map,P[i1("finalized")]=new Map,e3?.({ReactiveElement:P}),(c1.reactiveElementVersions??=[]).push("2.1.2");var Y1=globalThis,I2=L=>L,O1=Y1.trustedTypes,U2=O1?O1.createPolicy("lit-html",{createHTML:L=>L}):void 0,q2="$lit$",F=`lit$${Math.random().toFixed(9).slice(2)}$`,Y2="?"+F,t3=`<${Y2}>`,W=document,a1=()=>W.createComment(""),d1=L=>L===null||typeof L!="object"&&typeof L!="function",J1=Array.isArray,i3=L=>J1(L)||typeof L?.[Symbol.iterator]=="function",G1=`[ 	
\f\r]`,A1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,G2=/-->/g,Q2=/>/g,N=RegExp(`>|${G1}(?:([^\\s"'>=/]+)(${G1}*=${G1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),z2=/'/g,K2=/"/g,J2=/^(?:script|style|textarea|title)$/i,X1=L=>(C,...H)=>({_$litType$:L,strings:C,values:H}),d=X1(1),Y3=X1(2),J3=X1(3),s=Symbol.for("lit-noChange"),a=Symbol.for("lit-nothing"),j2=new WeakMap,$=W.createTreeWalker(W,129);function X2(L,C){if(!J1(L)||!L.hasOwnProperty("raw"))throw Error("invalid template strings array");return U2!==void 0?U2.createHTML(C):C}var o3=(L,C)=>{let H=L.length-1,V=[],M,r=C===2?"<svg>":C===3?"<math>":"",e=A1;for(let t=0;t<H;t++){let i=L[t],A,p,o=-1,n=0;for(;n<i.length&&(e.lastIndex=n,p=e.exec(i),p!==null);)n=e.lastIndex,e===A1?p[1]==="!--"?e=G2:p[1]!==void 0?e=Q2:p[2]!==void 0?(J2.test(p[2])&&(M=RegExp("</"+p[2],"g")),e=N):p[3]!==void 0&&(e=N):e===N?p[0]===">"?(e=M??A1,o=-1):p[1]===void 0?o=-2:(o=e.lastIndex-p[2].length,A=p[1],e=p[3]===void 0?N:p[3]==='"'?K2:z2):e===K2||e===z2?e=N:e===G2||e===Q2?e=A1:(e=N,M=void 0);let m=e===N&&L[t+1].startsWith("/>")?" ":"";r+=e===A1?i+t3:o>=0?(V.push(A),i.slice(0,o)+q2+i.slice(o)+F+m):i+F+(o===-2?t:m)}return[X2(L,r+(L[H]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),V]},p1=class L{constructor({strings:C,_$litType$:H},V){let M;this.parts=[];let r=0,e=0,t=C.length-1,i=this.parts,[A,p]=o3(C,H);if(this.el=L.createElement(A,V),$.currentNode=this.el.content,H===2||H===3){let o=this.el.content.firstChild;o.replaceWith(...o.childNodes)}for(;(M=$.nextNode())!==null&&i.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let o of M.getAttributeNames())if(o.endsWith(q2)){let n=p[e++],m=M.getAttribute(o).split(F),k=/([.?@])?(.*)/.exec(n);i.push({type:1,index:r,name:k[2],strings:m,ctor:k[1]==="."?z1:k[1]==="?"?K1:k[1]==="@"?j1:q}),M.removeAttribute(o)}else o.startsWith(F)&&(i.push({type:6,index:r}),M.removeAttribute(o));if(J2.test(M.tagName)){let o=M.textContent.split(F),n=o.length-1;if(n>0){M.textContent=O1?O1.emptyScript:"";for(let m=0;m<n;m++)M.append(o[m],a1()),$.nextNode(),i.push({type:2,index:++r});M.append(o[n],a1())}}}else if(M.nodeType===8)if(M.data===Y2)i.push({type:2,index:r});else{let o=-1;for(;(o=M.data.indexOf(F,o+1))!==-1;)i.push({type:7,index:r}),o+=F.length-1}r++}}static createElement(C,H){let V=W.createElement("template");return V.innerHTML=C,V}};function j(L,C,H=L,V){if(C===s)return C;let M=V!==void 0?H._$Co?.[V]:H._$Cl,r=d1(C)?void 0:C._$litDirective$;return M?.constructor!==r&&(M?._$AO?.(!1),r===void 0?M=void 0:(M=new r(L),M._$AT(L,H,V)),V!==void 0?(H._$Co??=[])[V]=M:H._$Cl=M),M!==void 0&&(C=j(L,M._$AS(L,C.values),M,V)),C}var Q1=class{constructor(C,H){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=H}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:H},parts:V}=this._$AD,M=(C?.creationScope??W).importNode(H,!0);$.currentNode=M;let r=$.nextNode(),e=0,t=0,i=V[0];for(;i!==void 0;){if(e===i.index){let A;i.type===2?A=new m1(r,r.nextSibling,this,C):i.type===1?A=new i.ctor(r,i.name,i.strings,this,C):i.type===6&&(A=new q1(r,this,C)),this._$AV.push(A),i=V[++t]}e!==i?.index&&(r=$.nextNode(),e++)}return $.currentNode=W,M}p(C){let H=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(C,V,H),H+=V.strings.length-2):V._$AI(C[H])),H++}},m1=class L{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,H,V,M){this.type=2,this._$AH=a,this._$AN=void 0,this._$AA=C,this._$AB=H,this._$AM=V,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,H=this._$AM;return H!==void 0&&C?.nodeType===11&&(C=H.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,H=this){C=j(this,C,H),d1(C)?C===a||C==null||C===""?(this._$AH!==a&&this._$AR(),this._$AH=a):C!==this._$AH&&C!==s&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):i3(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==a&&d1(this._$AH)?this._$AA.nextSibling.data=C:this.T(W.createTextNode(C)),this._$AH=C}$(C){let{values:H,_$litType$:V}=C,M=typeof V=="number"?this._$AC(C):(V.el===void 0&&(V.el=p1.createElement(X2(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===M)this._$AH.p(H);else{let r=new Q1(M,this),e=r.u(this.options);r.p(H),this.T(e),this._$AH=r}}_$AC(C){let H=j2.get(C.strings);return H===void 0&&j2.set(C.strings,H=new p1(C)),H}k(C){J1(this._$AH)||(this._$AH=[],this._$AR());let H=this._$AH,V,M=0;for(let r of C)M===H.length?H.push(V=new L(this.O(a1()),this.O(a1()),this,this.options)):V=H[M],V._$AI(r),M++;M<H.length&&(this._$AR(V&&V._$AB.nextSibling,M),H.length=M)}_$AR(C=this._$AA.nextSibling,H){for(this._$AP?.(!1,!0,H);C!==this._$AB;){let V=I2(C).nextSibling;I2(C).remove(),C=V}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,H,V,M,r){this.type=1,this._$AH=a,this._$AN=void 0,this.element=C,this.name=H,this._$AM=M,this.options=r,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=a}_$AI(C,H=this,V,M){let r=this.strings,e=!1;if(r===void 0)C=j(this,C,H,0),e=!d1(C)||C!==this._$AH&&C!==s,e&&(this._$AH=C);else{let t=C,i,A;for(C=r[0],i=0;i<r.length-1;i++)A=j(this,t[V+i],H,i),A===s&&(A=this._$AH[i]),e||=!d1(A)||A!==this._$AH[i],A===a?C=a:C!==a&&(C+=(A??"")+r[i+1]),this._$AH[i]=A}e&&!M&&this.j(C)}j(C){C===a?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},z1=class extends q{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===a?void 0:C}},K1=class extends q{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==a)}},j1=class extends q{constructor(C,H,V,M,r){super(C,H,V,M,r),this.type=5}_$AI(C,H=this){if((C=j(this,C,H,0)??a)===s)return;let V=this._$AH,M=C===a&&V!==a||C.capture!==V.capture||C.once!==V.once||C.passive!==V.passive,r=C!==a&&(V===a||M);M&&this.element.removeEventListener(this.name,this,V),r&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},q1=class{constructor(C,H,V){this.element=C,this.type=6,this._$AN=void 0,this._$AM=H,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(C){j(this,C)}};var A3=Y1.litHtmlPolyfillSupport;A3?.(p1,m1),(Y1.litHtmlVersions??=[]).push("3.3.3");var C5=(L,C,H)=>{let V=H?.renderBefore??C,M=V._$litPart$;if(M===void 0){let r=H?.renderBefore??null;V._$litPart$=M=new m1(C.insertBefore(a1(),r),r,void 0,H??{})}return M._$AI(L),M};var C2=globalThis,w=class extends P{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let H=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=C5(H,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return s}};w._$litElement$=!0,w.finalized=!0,C2.litElementHydrateSupport?.({LitElement:w});var a3=C2.litElementPolyfillSupport;a3?.({LitElement:w});(C2.litElementVersions??=[]).push("4.2.2");var d3={attribute:!0,type:String,converter:o1,reflect:!1,hasChanged:h1},p3=(L=d3,C,H)=>{let{kind:V,metadata:M}=H,r=globalThis.litPropertyMetadata.get(M);if(r===void 0&&globalThis.litPropertyMetadata.set(M,r=new Map),V==="setter"&&((L=Object.create(L)).wrapped=!0),r.set(H.name,L),V==="accessor"){let{name:e}=H;return{set(t){let i=C.get.call(this);C.set.call(this,t),this.requestUpdate(e,i,L,!0,t)},init(t){return t!==void 0&&this.C(e,void 0,L,t),t}}}if(V==="setter"){let{name:e}=H;return function(t){let i=this[e];C.call(this,t),this.requestUpdate(e,i,L,!0,t)}}throw Error("Unsupported decorator location: "+V)};function I(L){return(C,H)=>typeof H=="object"?p3(L,C,H):((V,M,r)=>{let e=M.hasOwnProperty(r);return M.constructor.createProperty(r,V),e?Object.getOwnPropertyDescriptor(M,r):void 0})(L,C,H)}function Y(L){return I({...L,state:!0,attribute:!1})}var U=(L,C,H)=>(H.configurable=!0,H.enumerable=!0,Reflect.decorate&&typeof C!="object"&&Object.defineProperty(L,C,H),H);function H5(L,C){return(H,V,M)=>{let r=e=>e.renderRoot?.querySelector(L)??null;if(C){let{get:e,set:t}=typeof V=="object"?H:M??(()=>{let i=Symbol();return{get(){return this[i]},set(A){this[i]=A}}})();return U(H,V,{get(){let i=e.call(this);return i===void 0&&(i=r(this),(i!==null||this.hasUpdated)&&t.call(this,i)),i}})}return U(H,V,{get(){return r(this)}})}}var f1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},J=L=>(...C)=>({_$litDirective$:L,values:C}),R=class{constructor(C){}get _$AU(){return this._$AM._$AU}_$AT(C,H,V){this._$Ct=C,this._$AM=H,this._$Ci=V}_$AS(C,H){return this.update(C,H)}update(C,H){return this.render(...H)}};var H2=J(class extends R{constructor(L){if(super(L),L.type!==f1.ATTRIBUTE||L.name!=="class"||L.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(L){return" "+Object.keys(L).filter(C=>L[C]).join(" ")+" "}update(L,[C]){if(this.st===void 0){this.st=new Set,L.strings!==void 0&&(this.nt=new Set(L.strings.join(" ").split(/\s/).filter(V=>V!=="")));for(let V in C)C[V]&&!this.nt?.has(V)&&this.st.add(V);return this.render(C)}let H=L.element.classList;for(let V of this.st)V in C||(H.remove(V),this.st.delete(V));for(let V in C){let M=!!C[V];M===this.st.has(V)||this.nt?.has(V)||(M?(H.add(V),this.st.add(V)):(H.remove(V),this.st.delete(V)))}return s}});var V5="important",m3=" !"+V5,g1=J(class extends R{constructor(L){if(super(L),L.type!==f1.ATTRIBUTE||L.name!=="style"||L.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(L){return Object.keys(L).reduce((C,H)=>{let V=L[H];return V==null?C:C+`${H=H.includes("-")?H:H.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${V};`},"")}update(L,[C]){let{style:H}=L.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(C)),this.render(C);for(let V of this.ft)C[V]==null&&(this.ft.delete(V),V.includes("-")?H.removeProperty(V):H[V]=null);for(let V in C){let M=C[V];if(M!=null){this.ft.add(V);let r=typeof M=="string"&&M.endsWith(m3);V.includes("-")||r?H.setProperty(V,r?M.slice(0,-11):M,r?V5:""):H[V]=M}}return s}});var E="xiaomi_pet_feeder",C1="xiaomi-pet-feeder-card",n1=`${C1}-editor`,X=["tile","overview","dial","graph"],b1=["status","bowl","eaten","progress","next","log","portions","feed"],n3=["icon","name","state","bowl","eaten","progress","next","graph","portions","feed"],k1=["buttons","select","slider"],y1=["card","plain"],L2={tile:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,progress:!1,next:!1,portions:!0,feed:!0},overview:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,progress:!0,next:!0,portions:!0,feed:!0},dial:{name:!0,state:!0,bowl:!0,eaten:!0,progress:!0,next:!0,portions:!0,feed:!0},graph:{icon:!0,name:!0,state:!0,bowl:!0,eaten:!0,progress:!1,next:!0,graph:!0,portions:!0,feed:!0}},x=L=>L.layout??"tile",w1=L=>n3.filter(C=>C in L2[L]),M2=(L,C)=>L2[L][C]??!1,B=(L,C)=>C in L2[x(L)]&&(L[`show_${C}`]??M2(x(L),C)),T=L=>L.portions_control??(x(L)==="overview"?"select":"buttons"),V2=(L,C)=>L===void 0||C.includes(L),B1=L=>{if(!V2(L.layout,X))throw new Error(`"layout" must be one of: ${X.join(", ")}`);if(!V2(L.portions_control,k1))throw new Error(`"portions_control" must be one of: ${k1.join(", ")}`);if(!V2(L.appearance,y1))throw new Error(`"appearance" must be one of: ${y1.join(", ")}`);if(L.device!==void 0&&typeof L.device!="string")throw new Error('"device" must be the ID of a device');let{entities:C}=L;if(C!==void 0&&(typeof C!="object"||C===null||Array.isArray(C)))throw new Error(`"entities" must have one entity for each of: ${b1.join(", ")}`);if(C?.problems!==void 0&&!Array.isArray(C.problems))throw new Error('"entities.problems" must be a list of binary sensors')};var l3=new Set("primary accent red pink purple deep-purple indigo blue light-blue cyan teal green light-green lime yellow amber orange deep-orange brown light-grey grey dark-grey blue-grey black white primary-text secondary-text disabled".split(" ")),M5=L=>l3.has(L)?`var(--${L}-color)`:L,r5=L=>{if(L.time_format==="language"||L.time_format==="system"){let C=L.time_format==="language"?L.language:void 0;return new Date(2023,0,1,22).toLocaleString(C).includes("10")}return L.time_format==="12"},v3=L=>L.locale.time_zone==="local"&&Intl.DateTimeFormat().resolvedOptions().timeZone||L.config.time_zone,r2=(L,C,H=v3(L))=>new Intl.DateTimeFormat(L.locale.language,{hour:"numeric",minute:"2-digit",hourCycle:r5(L.locale)?"h12":"h23",timeZone:H}).format(C),e2=(L,C)=>{let H=new Date(Date.UTC(2024,0,1,C));return r5(L.locale)?new Intl.DateTimeFormat(L.locale.language,{hour:"numeric",hourCycle:"h12",timeZone:"UTC"}).format(H):r2(L,H,"UTC")},l1=(L,C)=>{let H=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23",timeZone:C}).formatToParts(L),V=M=>Number(H.find(r=>r.type===M)?.value??0);return{year:V("year"),month:V("month"),day:V("day"),hour:V("hour"),minute:V("minute"),second:V("second")}},L5=({year:L,month:C,day:H,hour:V,minute:M,second:r})=>Date.UTC(L,C-1,H,V,M,r),t2=(L,C)=>{let H=L5(L),V=H;for(let M=0;M<2;M++)V+=H-L5(l1(new Date(V),C));return new Date(V)},e5=(L,C)=>t2({...l1(L,C),hour:0,minute:0,second:0},C);var t5=()=>new Array(24).fill(0),i5=(L,C)=>{let H=L?.attributes.records;if(!Array.isArray(H))return;let V=t5();for(let{time:M,type:r,grams:e}of H){if(r!=="meal"||!M||!e)continue;let t=new Date(M);isNaN(t.getTime())||(V[l1(t,C).hour]+=e)}return V},x3=(L,C)=>{let H=t5(),V;for(let{s:M,lu:r}of L){let e=M===""?NaN:Number(M);if(!isNaN(e)){if(V!==void 0){let t=e>=V?e-V:e;H[l1(new Date(r*1e3),C).hour]+=t}V=e}}return H},o5=async(L,C,H=new Date)=>{let V=L.config.time_zone,M=await L.callWS({type:"history/history_during_period",start_time:e5(H,V).toISOString(),entity_ids:[C],minimal_response:!0,no_attributes:!0,significant_changes_only:!1});return x3(M[C]??[],V)};var Z3={status:"sensor.status",bowl:"sensor.bowl_food",eaten:"sensor.eaten_today",progress:"sensor.schedule_progress",next:"calendar.feeding",log:"sensor.feeding_log",portions:"number.portions",feed:"button.dispense"},i2=L=>L.substring(0,L.indexOf(".")),s3=(L,C)=>{let H=new Map;for(let M of Object.values(L.entities))if(M?.device_id===C&&M.platform===E){let r=i2(M.entity_id);H.set(`${r}.${M.translation_key}`,M.entity_id)}let V={};for(let M of b1){let r=H.get(Z3[M]);r&&(V[M]=r)}return V},P1=L=>Object.values(L.entities).find(C=>C?.platform===E&&C.device_id&&L.devices[C.device_id])?.device_id??void 0,T1=(L,C)=>{let H=C?L.entities[C]:void 0;return H?.platform===E?H.device_id??void 0:void 0},O=(L,C)=>C.device?s3(L,C.device):C.entities??{},H1=L=>[...b1.flatMap(C=>L[C]??[]),...L.problems??[]],v1=L=>L.status??L.bowl??L.eaten??L.feed??H1(L)[0],G=L=>L!==void 0&&L.state!=="unavailable"&&L.state!=="unknown";var a5=10,A5={food_stuck:"error",bowl_error:"error",food_low:"warning",low_intake:"warning",refill_due:"warning"},u3="dispensing",Z=(L,C)=>C?L.states[C]:void 0,d5=(L,C)=>Z(L,C.status)?.state===u3,p5=(L,C)=>{let H=Z(L,C.status);if(H&&A5[H.state])return{severity:A5[H.state],stateObj:H,text:L.formatEntityState(H)};for(let V of C.problems??[]){let M=Z(L,V);if(M?.state==="on")return{severity:"warning",stateObj:M,text:L.formatEntityName(M,{type:"entity"})||L.formatEntityName(M)}}},S3=/^(\d+)-(\d+)-(\d+)[ T](\d+):(\d+)/,c3=(L,C)=>{if(!C||C.state==="unavailable")return;if(!C.entity_id.startsWith("calendar.")){let i=new Date(C.state);return isNaN(i.getTime())?void 0:i}let H=S3.exec(String(C.attributes.start_time??""));if(!H)return;let[V,M,r,e,t]=H.slice(1).map(Number);return t2({year:V,month:M,day:r,hour:e,minute:t,second:0},L.config.time_zone)},m5=(L,C)=>{let H=c3(L,C);return H&&r2(L,H)},n5=L=>{if(!L)return;let{min:C,max:H,step:V}=L.attributes,M=Number(L.state);return{stateObj:L,value:G(L)&&!isNaN(M)?M:C??1,min:C??1,max:H??15,step:V||1}},h3=5,l5=({value:L,min:C,max:H,step:V})=>{let M=[];for(let r=C;r<=H&&M.length<h3;r+=V)M.push(r);return M.includes(L)||(M[M.length-1]=L),M},v5=L=>{let C=L.split(".")[0];return{domain:C,service:["button","input_button"].includes(C)?"press":"turn_on"}};var _=(L,C,H)=>{L.dispatchEvent(new CustomEvent(C,{bubbles:!0,composed:!0,detail:H}))};var O3=()=>{let L=document.body.querySelector("action-handler");if(L)return L;let C=document.createElement("action-handler");return document.body.appendChild(C),C},x5=J(class extends R{update(L,[C]){return O3().bind?.(L.element,C),s}render(L){return s}}),D=L=>L!==void 0&&L.action!=="none",Z5=(L,C,H)=>_(L,"hass-action",{config:C,action:H}),s5=(L,C)=>_(L,"hass-more-info",{entityId:C});var o2={"card.name":"Pet feeder","card.description":"Food in the bowl, food eaten today and a button to feed your pet.","card.in_bowl":"{value} in the bowl","card.eaten_today":"{value} eaten today","card.progress":"{value} of the schedule","card.next_feeding":"Next feeding {time}","card.feed":"Feed","card.portions":"Portions","card.portion":"portion","card.portions_unit":"portions","card.grams":"\u2248 {grams} g","card.no_feeder":"Choose a feeder or its entities","card.device_not_found":"This feeder no longer exists","label.bowl":"In the bowl","label.eaten":"Eaten today","label.progress":"Schedule","label.next":"Next feeding","label.state":"Status","editor.source":"Data source","editor.source.device":"Feeder","editor.source.entities":"Entities","editor.device":"Feeder","editor.entities":"Entities","editor.entities.status":"Status","editor.entities.bowl":"Food in the bowl","editor.entities.eaten":"Food eaten today","editor.entities.progress":"Schedule progress","editor.entities.next":"Next feeding","editor.entities.next_helper":"A calendar or a timestamp sensor","editor.entities.log":"Feeding log","editor.entities.log_helper":"Optional, for the graph. Without it, the graph uses the history of the food eaten today","editor.entities.portions":"Portions to dispense","editor.entities.feed":"Feed button","editor.entities.problems":"Alerts","editor.entities.problems_helper":"Shown while they are on","editor.layout":"Layout","editor.layout.tile":"Tile","editor.layout.overview":"Overview","editor.layout.dial":"Dial","editor.layout.graph":"Graph","editor.displayed_elements":"Displayed elements","editor.element.icon":"Icon","editor.element.name":"Name","editor.element.state":"Status and alerts","editor.element.bowl":"Food in the bowl","editor.element.eaten":"Food eaten today","editor.element.progress":"Schedule progress","editor.element.next":"Next feeding","editor.element.graph":"Graph of the day","editor.element.portions":"Portions","editor.element.feed":"Feed button","editor.style":"Style","editor.appearance":"Frame","editor.appearance.card":"Card","editor.appearance.plain":"Frameless, like more-info","editor.controls":"Controls","editor.portions_control":"Portions control","editor.portions_control.buttons":"Buttons","editor.portions_control.select":"Segments","editor.portions_control.slider":"Slider","editor.action_name":"Text of the button"};var u5={"card.name":"Comedero de mascotas","card.description":"Comida en el cuenco, comida consumida hoy y un bot\xF3n para alimentar a tu mascota.","card.in_bowl":"{value} en el cuenco","card.eaten_today":"{value} comidos hoy","card.progress":"{value} del programa","card.next_feeding":"Pr\xF3xima comida {time}","card.feed":"Alimentar","card.portions":"Porciones","card.portion":"porci\xF3n","card.portions_unit":"porciones","card.grams":"\u2248 {grams} g","card.no_feeder":"Elige un comedero o sus entidades","card.device_not_found":"Este comedero ya no existe","label.bowl":"En el cuenco","label.eaten":"Comido hoy","label.progress":"Programa","label.next":"Pr\xF3xima comida","label.state":"Estado","editor.source":"Origen de los datos","editor.source.device":"Comedero","editor.source.entities":"Entidades","editor.device":"Comedero","editor.entities":"Entidades","editor.entities.status":"Estado","editor.entities.bowl":"Comida en el cuenco","editor.entities.eaten":"Comida consumida hoy","editor.entities.progress":"Progreso del programa","editor.entities.next":"Pr\xF3xima comida","editor.entities.next_helper":"Un calendario o un sensor de fecha y hora","editor.entities.log":"Registro de alimentaci\xF3n","editor.entities.log_helper":"Opcional, para el gr\xE1fico. Sin \xE9l, el gr\xE1fico usa el historial de la comida consumida hoy","editor.entities.portions":"Porciones a dispensar","editor.entities.feed":"Bot\xF3n para alimentar","editor.entities.problems":"Alertas","editor.entities.problems_helper":"Se muestran mientras est\xE1n activas","editor.layout":"Dise\xF1o","editor.layout.tile":"Tile","editor.layout.overview":"Resumen","editor.layout.dial":"Circular","editor.layout.graph":"Gr\xE1fico","editor.displayed_elements":"Elementos visibles","editor.element.icon":"Icono","editor.element.name":"Nombre","editor.element.state":"Estado y alertas","editor.element.bowl":"Comida en el cuenco","editor.element.eaten":"Comida consumida hoy","editor.element.progress":"Progreso del programa","editor.element.next":"Pr\xF3xima comida","editor.element.graph":"Gr\xE1fico del d\xEDa","editor.element.portions":"Porciones","editor.element.feed":"Bot\xF3n para alimentar","editor.style":"Estilo","editor.appearance":"Marco","editor.appearance.card":"Tarjeta","editor.appearance.plain":"Sin marco, como more-info","editor.controls":"Controles","editor.portions_control":"Control de porciones","editor.portions_control.buttons":"Botones","editor.portions_control.select":"Segmentos","editor.portions_control.slider":"Deslizador","editor.action_name":"Texto del bot\xF3n"};var S5={en:o2,es:u5},f3=()=>(document.querySelector("home-assistant")?.hass?.language??document.documentElement.lang)||"en",f=(L,C,H={})=>{let V=L?.language??f3();return(S5[V]??S5[V.split("-")[0]]??o2)[C].replace(/\{(\w+)\}/g,(r,e)=>String(H[e]??""))};var g3=56,c5=8,k3=9,h5=56,x1=42,y3=12,F1=12,O5=L=>Math.max(1,Math.ceil((L+c5)/(g3+c5))),R1=L=>L.reduce((C,H)=>C+H+y3,0),A2=L=>{let C=(...p)=>p.filter(o=>B(L,o)).length,H=L.grid_options?.columns,V=typeof H=="number"&&H<k3,M=C("portions","feed"),e=V?new Array(M).fill(x1):M?[x1]:[],t,i;switch(x(L)){case"tile":t=(C("icon","name","state","bowl","eaten","progress","next")?h5:F1)+R1(e);break;case"overview":{let p=C("bowl","eaten","progress"),o=T(L)==="buttons"?0:20;t=(C("icon","name","state","next")?h5:F1)+R1([...p?[V?p*24-4:44]:[],...C("portions")?[x1+o]:[],...C("feed")?[x1]:[]]);break}case"dial":{let p=(C("name")?40:F1)+R1([...C("state","next")?[20]:[],...C("portions")?[48]:[],...C("feed")?[x1]:[]]);t=p+(V?150:230),i=p+140;break}case"graph":t=(C("icon","name")?40:F1)+(C("eaten")?40:0)+R1([...C("graph")?[110]:[],...new Array(C("bowl","progress")+(C("state","next")?1:0)).fill(24),...e]);break}let A=O5(t);return{columns:12,min_columns:6,rows:A,min_rows:i?O5(i):A}};var f5=t1`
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
    .bare {
      justify-content: center;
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
    .row:focus-visible {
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
      ha-card {
        transition: none;
      }
    }
  }
`;var a2="\u2014",b3=2e3,w3=["entities","devices","locale","localize","formatEntityState","formatEntityStateToParts","formatEntityName"],B3=async()=>{if(customElements.get("ha-form"))return;await window.loadCardHelpers?.(),await customElements.get("hui-tile-card")?.getConfigElement?.()},g5,k5,y5,b5,w5,B5,P5,l,d2,p2,m2,n2,l2,v2,g=class extends(P5=w,B5=[I({attribute:!1})],w5=[I({attribute:!1})],b5=[Y()],y5=[Y()],k5=[Y()],g5=[H5("ha-action-result")],P5){constructor(){super(...arguments);b(this,d2,v(l,8,this)),v(l,11,this);b(this,p2,v(l,12,this)),v(l,15,this);b(this,m2,v(l,16,this)),v(l,19,this);b(this,n2,v(l,20,this)),v(l,23,this);b(this,l2,v(l,24,this)),v(l,27,this);b(this,v2,v(l,28,this)),v(l,31,this);c(this,"_saving",Promise.resolve());c(this,"_hoursSource");c(this,"_cardAction",H=>{let{tap_action:V,hold_action:M,double_tap_action:r}=this._config;this._runAction(H,{tap_action:V,hold_action:M,double_tap_action:r})});c(this,"_iconAction",H=>{let V=this._config;if(H.stopPropagation(),H.detail.action==="tap"&&!D(V.icon_tap_action)){this._cardAction(H);return}this._runAction(H,{tap_action:V.icon_tap_action,hold_action:V.icon_hold_action,double_tap_action:V.icon_double_tap_action})});c(this,"_portionsChanged",H=>{H.stopPropagation(),H.detail.value!==void 0&&this._choose(Number(H.detail.value))});c(this,"_feed",H=>{H.stopPropagation();let V=this.hass,{feed:M}=O(V,this._config);if(!M||!this._result||this._result.busy)return;let{domain:r,service:e}=v5(M);_(this,"haptic","light"),this._result.run(this._saving.then(()=>V.callService(r,e,{},{entity_id:M})))})}static async getConfigElement(){return await B3(),document.createElement(n1)}static getStubConfig(H){let V=P1(H);return V?{layout:"tile",device:V}:{layout:"tile",entities:{}}}setConfig(H){if(!H)throw new Error("Invalid configuration");B1(H),this._config=H}getCardSize(){return this._config?Number(A2(this._config).rows):2}getGridOptions(){return this._config?A2(this._config):{}}shouldUpdate(H){if(H.size>1||!H.has("hass"))return!0;let V=H.get("hass"),{hass:M,_config:r}=this;return!V||!M||!r?!0:w3.some(e=>V[e]!==M[e])||H1(O(M,r)).some(e=>V.states[e]!==M.states[e])}willUpdate(){let{hass:H,_config:V}=this;if(!H||!V)return;let M=O(H,V);Number(Z(H,M.portions)?.state)===this._chosen&&(this._chosen=void 0),B(V,"graph")&&this._updateHours(H,M)}_updateHours(H,V){let M=Z(H,V.log),r=Z(H,V.eaten),e=Array.isArray(M?.attributes.records)?M:r;if(e===this._hoursSource)return;this._hoursSource=e;let t=i5(e,H.config.time_zone);if(t||!e){this._hours=t;return}o5(H,e.entity_id).then(i=>{this._hoursSource===e&&(this._hours=i)},()=>{})}_text(H,V){return f(this.hass,H,V)}_shows(H){return B(this._config,H)}_readFeeder(){let H=this.hass,V=this._config,M=O(H,V),r=Z(H,v1(M));if(!r)return;let e=p5(H,M),t=!e&&d5(H,M),i=r.state==="unavailable";return{entities:M,main:r,name:H.formatEntityName(r,V.name??{type:"device"})||H.formatEntityName(r),alert:e,dispensing:t,unavailable:i,notice:e?.text??(t||i?H.formatEntityState(r):void 0),next:m5(H,Z(H,M.next))}}render(){if(!this.hass||!this._config)return a;let H=this._readFeeder();if(!H)return this._renderMissing();let V=x(this._config),{alert:M,dispensing:r,unavailable:e}=H,{color:t}=this._config;return d`
      <ha-card
        role="group"
        aria-label=${H.name}
        class=${H2({[V]:!0,plain:this._config.appearance==="plain",alert:!!M,error:M?.severity==="error",dispensing:r,unavailable:e})}
        style=${g1({"--feeder-color":t?M5(t):void 0})}
      >
        ${V==="tile"||V==="overview"?this._renderTile(H):d`
                ${this._renderBackground(H)}
                ${V==="dial"?this._renderDial(H):this._renderGraph(H)}
              `}
      </ha-card>
    `}_renderMissing(){let H=this.hass,V=this._config,M=this._text("card.no_feeder");return H.config.state==="NOT_RUNNING"?M=H.localize("ui.panel.lovelace.warning.starting"):H1(O(H,V)).length?M=H.localize("ui.card.common.entity_not_found"):V.device&&!H.devices[V.device]&&(M=this._text("card.device_not_found")),d`<hui-warning>${M}</hui-warning>`}_runAction(H,V){let M=v1(O(this.hass,this._config));Z5(this,{entity:M,...V},H.detail.action)}get _interactive(){let{tap_action:H,hold_action:V,double_tap_action:M}=this._config;return!H||[H,V,M].some(D)}get _gestures(){return{hasHold:D(this._config.hold_action),hasDoubleClick:D(this._config.double_tap_action)}}_moreInfo(H){return V=>{V.stopPropagation(),s5(this,H)}}_renderBackground({name:H}){return this._interactive?d`
      <div
        class="background"
        role="button"
        tabindex="0"
        aria-label=${H}
        @action=${this._cardAction}
        ${x5(this._gestures)}
      >
        <ha-ripple></ha-ripple>
      </div>
    `:a}_reading(H,{entities:V}){let M=Z(this.hass,V[H]);if(!(!M||!this._shows(H)))return{stateObj:M,text:G(M)?this.hass.formatEntityState(M):a2}}_parts(H){if(!G(H))return{value:a2};let V=this.hass.formatEntityStateToParts(H),M=r=>V.filter(e=>e.type===r).map(e=>e.value).join("");return{value:M("value"),unit:M("unit")||void 0}}_statusLine({notice:H,next:V,main:M,entities:r}){return H&&this._shows("state")?H:V&&this._shows("next")?this._text("card.next_feeding",{time:V}):this._shows("state")&&r.status?this.hass.formatEntityState(M):void 0}_tileLine(H){let{notice:V,next:M,unavailable:r}=H,e=[];if(V&&this._shows("state")&&e.push(V),!r){let t=[["bowl","card.in_bowl"],["eaten","card.eaten_today"],["progress","card.progress"]];for(let[i,A]of t){let p=this._reading(i,H);p&&e.push(this._text(A,{value:p.text}))}M&&this._shows("next")&&e.push(this._text("card.next_feeding",{time:M}))}return e.length?e.join(" \xB7 "):this._statusLine(H)}_bowlIcon(H){return!H||this._isOurs(H)?void 0:this.hass.entities[H.entity_id]?.icon??H.attributes.icon??"mdi:bowl-mix"}_renderIcon({entities:H,main:V,alert:M,dispensing:r}){let e=M||r,t=Z(this.hass,H.bowl)??V;return d`
      <ha-state-icon
        slot="icon"
        class="icon"
        .icon=${e?void 0:this._config.icon??this._bowlIcon(t)}
        .stateObj=${M?.stateObj??(r?V:t)}
      ></ha-state-icon>
    `}_portions({entities:H}){if(!this._shows("portions"))return;let V=n5(Z(this.hass,H.portions));return V&&{...V,value:this._chosen??V.value}}_isOurs(H){return this.hass.entities[H.entity_id]?.platform===E}_grams({stateObj:H,value:V}){return this._isOurs(H)?this._text("card.grams",{grams:V*a5}):void 0}_portionsUnit({stateObj:H,value:V}){return this._isOurs(H)?this._text(V===1?"card.portion":"card.portions_unit"):this._parts(H).unit}_choose(H){let V=this.hass,{portions:M}=O(V,this._config);if(!M)return;this._chosen=H;let r=V.callService(i2(M),"set_value",{value:H},{entity_id:M});this._saving=r,r.then(()=>window.setTimeout(()=>this._forgetChosen(r),b3),()=>this._forgetChosen(r))}_forgetChosen(H){this._saving===H&&(this._chosen=void 0,this._saving=Promise.resolve())}_step(H,V){return()=>{let{value:M,min:r,max:e,step:t}=H;_(this,"haptic","light"),this._choose(Math.min(e,Math.max(r,M+V*t)))}}_renderPortions(H){let V=this._portions(H);if(!V)return a;let{value:M,min:r,max:e,step:t,stateObj:i}=V,A=T(this._config),p=x(this._config),o=i.state==="unavailable",n=this._text("card.portions");if(A==="buttons"&&p==="dial")return this._renderStepper(V,o);let m=this._portionsUnit(V),k=[M,m].filter(Boolean).join(" "),L1=this._grams(V);return d`
      <div class="portions">
        ${A!=="buttons"&&(p==="overview"||p==="dial")?d`
                <div class="legend">
                  <span>${n}</span>
                  <span>${(A==="slider"?[k,L1]:[L1]).filter(Boolean).join(" \xB7 ")}</span>
                </div>
              `:a}
        ${A==="buttons"?d`
                <ha-control-number-buttons
                  .label=${n}
                  .value=${M}
                  .min=${r}
                  .max=${e}
                  .step=${t}
                  .unit=${m}
                  .locale=${this.hass.locale}
                  .disabled=${o}
                  @value-changed=${this._portionsChanged}
                ></ha-control-number-buttons>
              `:A==="slider"?d`
                  <ha-control-slider
                    show-handle
                    .label=${n}
                    .value=${M}
                    .min=${r}
                    .max=${e}
                    .step=${t}
                    .unit=${m}
                    .locale=${this.hass.locale}
                    .disabled=${o}
                    @value-changed=${this._portionsChanged}
                  ></ha-control-slider>
                `:d`
                  <ha-control-select
                    .label=${n}
                    .value=${String(M)}
                    .options=${l5(V).map(Z1=>({value:String(Z1),label:String(Z1)}))}
                    .disabled=${o}
                    @value-changed=${this._portionsChanged}
                  ></ha-control-select>
                `}
      </div>
    `}_renderStepper(H,V){let{value:M,min:r,max:e}=H,t=A=>d`
      <ha-outlined-icon-button
        .label=${this.hass.localize(`ui.components.number-buttons.${A>0?"increment":"decrement"}`)}
        .disabled=${V||(A>0?M>=e:M<=r)}
        @click=${this._step(H,A)}
      >
        <ha-svg-icon .path=${A>0?F2:P2}></ha-svg-icon>
      </ha-outlined-icon-button>
    `,i=this._grams(H);return d`
      <div class="portions">
        <div class="stepper">
          ${t(-1)}
          <div class="amount" aria-live="polite">
            ${M} ${this._portionsUnit(H)}
            ${i?d`<small>${i}</small>`:a}
          </div>
          ${t(1)}
        </div>
      </div>
    `}_renderFeed(H){let V=Z(this.hass,H.entities.feed);if(!V||!this._shows("feed"))return a;let M=this._config.action_name||this._text("card.feed"),r=T(this._config)==="slider"&&["tile","graph"].includes(x(this._config))?this._portions(H):void 0;return d`
      <ha-control-button
        class="feed"
        .disabled=${V.state==="unavailable"||H.dispensing}
        @click=${this._feed}
      >
        <ha-action-result>
          <span class="label">
            <ha-state-icon .stateObj=${V}></ha-state-icon>
            ${M}${r?` (${r.value})`:a}
          </span>
        </ha-action-result>
      </ha-control-button>
    `}_renderControls(H){let V=this._renderPortions(H),M=this._renderFeed(H);return V===a&&M===a?a:d`<div class="controls">${V}${M}</div>`}_renderTile(H){let V=this._config,M=x(V)==="overview",r=M?this._statusLine(H):this._tileLine(H),e=this._shows("name")?H.name:void 0,t=this._shows("icon"),i=d`
      ${M?this._renderMetrics(H):a}
      ${this._renderControls(H)}
    `;return!t&&!e&&!r?d`<div class="content bare">${i}</div>`:d`
      <ha-tile-container
        .fixedInfoHeight=${this.layout==="grid"&&V.grid_options?.rows!=="auto"}
        .interactive=${this._interactive}
        .actionHandlerOptions=${this._gestures}
        @action=${this._cardAction}
      >
        ${t?d`
                <ha-tile-icon
                  slot="icon"
                  .interactive=${!V.icon_tap_action||[V.icon_tap_action,V.icon_hold_action,V.icon_double_tap_action].some(D)}
                  .accessibleLabel=${H.name}
                  .actionHandlerOptions=${{hasHold:D(V.icon_hold_action),hasDoubleClick:D(V.icon_double_tap_action)}}
                  @action=${this._iconAction}
                >
                  ${this._renderIcon(H)}
                  ${H.alert?d`
                          <ha-tile-badge>
                            <ha-svg-icon
                              .path=${b2}
                            ></ha-svg-icon>
                          </ha-tile-badge>
                        `:a}
                </ha-tile-icon>
              `:a}
        <ha-tile-info slot="info">
          ${e?d`<span slot="primary">${e}</span>`:a}
          ${r?d`<span slot="secondary">${r}</span>`:a}
        </ha-tile-info>
        <div slot="features" class="content">${i}</div>
      </ha-tile-container>
    `}_renderMetrics(H){let V=["bowl","eaten","progress"].flatMap(M=>{let r=this._reading(M,H);return r?[{element:M,...r}]:[]});return V.length?d`
      <div class="metrics">
        ${V.map(({element:M,stateObj:r,text:e})=>d`
            <button
              type="button"
              class="metric ${M}"
              @click=${this._moreInfo(r.entity_id)}
            >
              <span class="value">${e}</span>
              <span class="label">${this._text(`label.${M}`)}</span>
              <ha-ripple></ha-ripple>
            </button>
          `)}
      </div>
    `:a}_renderBigNumber(H){let V=Number(H.state);return G(H)&&!isNaN(V)?d`
          <ha-big-number
            .value=${V}
            .unit=${H.attributes.unit_of_measurement}
            .formatOptions=${{maximumFractionDigits:0}}
          ></ha-big-number>
        `:d`<p>${a2}</p>`}_renderDial(H){let V=this._reading("bowl",H),M=this._reading("eaten",H),r=this._reading("progress",H),e=M??V,t=this._statusLine(H);return d`
      <div class="content">
        ${this._shows("name")?d`<p class="title">${H.name}</p>`:a}
        <div class="gauge-area">
          <div class="gauge">
            <ha-control-circular-slider
              readonly
              .label=${this._text("label.progress")}
              .value=${r&&G(r.stateObj)?Number(r.stateObj.state):void 0}
              .min=${0}
              .max=${100}
            ></ha-control-circular-slider>
            <div class="info">
              ${e?d`
                      <p class="primary">
                        ${this._text(M?"label.eaten":"label.bowl")}
                      </p>
                      ${this._renderBigNumber(e.stateObj)}
                    `:a}
              ${M&&V?d`
                      <p class="secondary">
                        <ha-state-icon
                          .icon=${this._bowlIcon(V.stateObj)}
                          .stateObj=${V.stateObj}
                        ></ha-state-icon>
                        ${this._text("card.in_bowl",{value:V.text})}
                      </p>
                    `:a}
            </div>
            ${r?d`
                    <div class="foot">
                      ${this._text("label.progress")} ${r.text}
                    </div>
                  `:a}
          </div>
        </div>
        ${t?d`<p class="state-line">${t}</p>`:a}
        ${this._renderControls(H)}
      </div>
    `}_renderGraph(H){let V=this._reading("eaten",H),M=V&&this._parts(V.stateObj),r=this._shows("icon"),e=this._shows("name");return d`
      <div class="content">
        ${r||e?d`
                <div class="header">
                  ${e?d`<span class="name">${H.name}</span>`:a}
                  ${r?this._renderIcon(H):a}
                </div>
              `:a}
        ${M?d`
                <div class="reading">
                  ${M.value}
                  <span class="unit">
                    ${this._text("card.eaten_today",{value:M.unit??""}).trim()}
                  </span>
                </div>
              `:a}
        ${this._shows("graph")?this._renderChart(M?.unit??"g"):a}
        ${this._renderRows(H)} ${this._renderControls(H)}
      </div>
    `}_renderChart(H){let V=this.hass,M=this._hours??[],r=Math.max(...M,1);return d`
      <div class="chart">
        <div class="bars" role="img" aria-label=${this._text("label.eaten")}>
          ${M.map((e,t)=>d`
              <div
                class="bar"
                style=${g1({height:`${e/r*100}%`})}
                title=${`${e2(V,t)}: ${Math.round(e)} ${H}`}
              ></div>
            `)}
        </div>
        <div class="axis" aria-hidden="true">
          ${[0,6,12,18].map(e=>d`
              <span style=${g1({left:`${e/24*100}%`})}
                >${e2(V,e)}</span
              >
            `)}
        </div>
      </div>
    `}_renderRows(H){let V=this.hass,{entities:M,notice:r,next:e,alert:t}=H,i=[];for(let o of["bowl","progress"]){let n=this._reading(o,H);n&&i.push({...n,label:this._text(`label.${o}`),icon:o==="bowl"?this._bowlIcon(n.stateObj):void 0})}let A=Z(V,M.next),p=!!(e&&A&&this._shows("next"));if(this._shows("state")&&(r||!p)){let o=t?.stateObj??Z(V,M.status);o&&i.push({stateObj:o,label:this._text("label.state"),text:r??V.formatEntityState(o),alert:!!t})}else p&&i.push({stateObj:A,label:this._text("label.next"),text:e});return i.length?d`
      <div class="rows">
        ${i.map(o=>d`
            <button
              type="button"
              class=${H2({row:!0,alert:!!o.alert})}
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
    `:a}};l=s1(P5),d2=new WeakMap,p2=new WeakMap,m2=new WeakMap,n2=new WeakMap,l2=new WeakMap,v2=new WeakMap,y(l,4,"hass",B5,g,d2),y(l,4,"layout",w5,g,p2),y(l,4,"_config",b5,g,m2),y(l,4,"_chosen",y5,g,n2),y(l,4,"_hours",k5,g,l2),y(l,4,"_result",g5,g,v2),r1(l,g),c(g,"styles",f5);customElements.get(C1)||customElements.define(C1,g);var u=(L,C,H,V,M,r=Math.min(H,V)/2)=>`<rect x="${L}" y="${C}" width="${H}" height="${V}" rx="${r}" fill="INK" fill-opacity="${M}"/>`,T5=u(8,8,12,12,.32)+u(24,9,28,4,.32)+u(24,16,42,3,.12),F5=(L,C)=>`<path d="${L}" fill="none" stroke="INK" stroke-opacity="${C}" stroke-width="4" stroke-linecap="round"/>`,P3=[6,12,3,18,9,14,5,10],T3={tile:T5+u(8,42,37,10,.12,3)+u(49,42,37,10,.32,3),overview:T5+[8,36,64].map(L=>u(L,25,18,5,.32)).join("")+[8,27.5,47,66.5].map(L=>u(L,35,17.5,8,.12,2)).join("")+u(8,46,78,8,.32,3),dial:F5("M34.3 38.7 A18 18 0 1 1 59.7 38.7",.12)+F5("M34.3 38.7 A18 18 0 0 1 47 8",.32)+u(39,23,16,6,.32)+u(8,46,78,8,.32,3),graph:u(8,8,26,5,.32)+P3.map((L,C)=>u(8+C*10,40-L,8,L,.32,1.5)).join("")+u(8,46,37,8,.12,3)+u(49,46,37,8,.32,3)},R5=(L,C)=>{let[H,V,M]=C?["#1C1C1C","white",.24]:["white","black",.12],r=T3[L].replaceAll("INK",V).replace(/opacity="0\.(\d+)"/g,(e,t)=>C?`opacity="${t==="12"?.24:.48}"`:`opacity="0.${t}"`);return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="94" height="60" viewBox="0 0 94 60" fill="none"><rect width="94" height="60" rx="8" fill="${H}"/><rect x="0.5" y="0.5" width="93" height="59" rx="7.5" stroke="${V}" stroke-opacity="${M}"/>${r}</svg>`)}`},E5=L=>({src:R5(L,!1),src_dark:R5(L,!0)});var s2=L=>!L.device&&L.entities?"entities":"device",D5=L=>w1(x(L)).filter(C=>B(L,C)),u2=(L,C)=>{let H=O(L,C),V=v1(H);return{...C,source:s2(C),layout:x(C),appearance:C.appearance??"card",portions_control:T(C),displayed_elements:D5(C),...V?{entity:V,icon_entity:H.bowl??V}:{}}},F3=L=>L==null||L===""||Array.isArray(L)&&!L.length,x2=L=>Object.fromEntries(Object.entries(L).filter(([,C])=>!F3(C))),R3=(L,C,H)=>{let{device:V,entities:M,...r}=C;if(H==="entities")return{...r,entities:O(L,{...r,device:V})};let e=H1(M??{}).map(t=>T1(L,t)).find(Boolean)??P1(L);return e?{...r,device:e}:r},E3=["type","layout","device","entities","name","icon","color","appearance"],_3=L=>({...Object.fromEntries(E3.flatMap(C=>C in L?[[C,L[C]]]:[])),...L}),N5=(L,C,H)=>{let{source:V,displayed_elements:M,...r}=H;delete r.entity,delete r.icon_entity;let e=x2(r);e.entities&&(e.entities=x2(e.entities)),V!==s2(C)&&(e=R3(L,e,V));let t=x(e),i=D5(C);if(t===x(C))for(let A of w1(t)){let p=M.includes(A);p!==i.includes(A)&&(p===M2(t,A)?delete e[`show_${A}`]:e[`show_${A}`]=p)}return H.portions_control===T(C)?e.portions_control=C.portions_control:H.portions_control===T({...e,portions_control:void 0})&&delete e.portions_control,e.appearance==="card"&&delete e.appearance,t==="tile"&&!C.layout&&delete e.layout,_3(x2(e))},Z2=["sensor","number","input_number"],D3=[["status",{filter:{domain:["sensor","binary_sensor"]}}],["bowl",{filter:{domain:Z2}}],["eaten",{filter:{domain:Z2}}],["progress",{filter:{domain:Z2}}],["next",{filter:[{domain:"calendar"},{domain:"sensor",device_class:"timestamp"}]}],["log",{filter:{domain:"sensor"}}],["portions",{filter:{domain:["number","input_number"]}}],["feed",{filter:{domain:["button","input_button","script","scene"]}}],["problems",{multiple:!0,filter:{domain:"binary_sensor"}}]],N3={entity_id:"entity",area_id:"area"},V1=(L,C)=>({name:L,selector:{ui_action:{default_action:C}},context:N3}),_5=L=>({src:`/static/images/form/${L}.svg`,src_dark:`/static/images/form/${L}_dark.svg`}),$3={buttons:"feature_style_buttons",select:"feature_style_segments",slider:"feature_style_slider"},W3={card:"markdown_card",plain:"markdown_text_only"},$5=(L,C)=>{let H=e=>f(L,e),V=x(C),M=V==="tile"||V==="overview",r=[...B(C,"portions")?[{name:"portions_control",required:!0,selector:{select:{mode:"box",options:k1.map(e=>({value:e,label:H(`editor.portions_control.${e}`),image:_5($3[e])}))}}}]:[],...B(C,"feed")?[{name:"action_name",selector:{text:{}}}]:[]];return[{name:"source",required:!0,selector:{button_toggle:{options:["device","entities"].map(e=>({value:e,label:H(`editor.source.${e}`)}))}}},s2(C)==="device"?{name:"device",selector:{device:{filter:{integration:E}}}}:{name:"entities",type:"expandable",expanded:!0,iconPath:R2,schema:D3.map(([e,t])=>({name:e,selector:{entity:t}}))},{name:"layout",required:!0,selector:{select:{mode:"box",box_max_columns:2,options:X.map(e=>({value:e,label:H(`editor.layout.${e}`),image:E5(e)}))}}},{name:"content",type:"expandable",flatten:!0,iconPath:E2,schema:[{name:"name",selector:{entity_name:{default_name:{type:"device"}}},context:{entity:"entity"}},{name:"displayed_elements",selector:{select:{mode:"list",multiple:!0,options:w1(V).map(e=>({value:e,label:H(`editor.element.${e}`)}))}}}]},{name:"style",type:"expandable",flatten:!0,iconPath:T2,schema:[{name:"",type:"grid",schema:[...B(C,"icon")?[{name:"icon",selector:{icon:{}},context:{icon_entity:"icon_entity"}}]:[],{name:"color",selector:{ui_color:{default_color:"primary"}}}]},{name:"appearance",required:!0,selector:{select:{mode:"box",options:y1.map(e=>({value:e,label:H(`editor.appearance.${e}`),image:_5(W3[e])}))}}}]},...r.length?[{name:"controls",type:"expandable",flatten:!0,iconPath:w2,schema:r}]:[],{name:"interactions",type:"expandable",flatten:!0,iconPath:B2,schema:[V1("tap_action","more-info"),...M?[{name:"",type:"divider"},V1("icon_tap_action","more-info")]:[],{name:"",type:"optional_actions",flatten:!0,schema:[V1("hold_action","none"),...M?[V1("icon_hold_action","none")]:[],V1("double_tap_action","none"),...M?[V1("icon_double_tap_action","none")]:[]]}]}]},I3={name:"generic.name",icon:"generic.icon",color:"tile.color",content:"generic.content",interactions:"generic.interactions",tap_action:"generic.tap_action",hold_action:"generic.hold_action",double_tap_action:"generic.double_tap_action",icon_tap_action:"tile.icon_tap_action",icon_hold_action:"tile.icon_hold_action",icon_double_tap_action:"tile.icon_double_tap_action"},W5=L=>L?.includes("entities")??!1,I5=(L,C,H)=>{if(!C)return"";if(W5(H))return f(L,`editor.entities.${C}`);let V=I3[C];return V?L.localize(`ui.panel.lovelace.editor.card.${V}`):f(L,`editor.${C}`)},U3=new Set(["next","log","problems"]),U5=(L,C,H)=>W5(H)&&U3.has(C)?f(L,`editor.entities.${C}_helper`):void 0;var G5,Q5,z5,Q,S2,c2,z=class extends(z5=w,Q5=[I({attribute:!1})],G5=[Y()],z5){constructor(){super(...arguments);b(this,S2,v(Q,8,this)),v(Q,11,this);b(this,c2,v(Q,12,this)),v(Q,15,this);c(this,"_schema");c(this,"_label",({name:H},V,M)=>I5(this.hass,H,M?.path));c(this,"_helper",({name:H},V)=>U5(this.hass,H,V?.path))}setConfig(H){B1(H),this._config=H}render(){return!this.hass||!this._config?a:d`
      <ha-form
        .hass=${this.hass}
        .data=${u2(this.hass,this._config)}
        .schema=${this._getSchema(this.hass,this._config)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_getSchema(H,V){let{source:M,layout:r,displayed_elements:e}=u2(H,V),t=JSON.stringify([H.language,M,r,e]);return this._schema?.key!==t&&(this._schema={key:t,value:$5(H,V)}),this._schema.value}_valueChanged(H){H.stopPropagation(),!(!this.hass||!this._config)&&_(this,"config-changed",{config:N5(this.hass,this._config,H.detail.value)})}};Q=s1(z5),S2=new WeakMap,c2=new WeakMap,y(Q,4,"hass",Q5,z,S2),y(Q,4,"_config",G5,z,c2),r1(Q,z),c(z,"styles",t1`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `);customElements.get(n1)||customElements.define(n1,z);var E1=C1;window.customCards=window.customCards??[];window.customCards.some(L=>L.type===E1)||window.customCards.push({type:E1,get name(){return f(void 0,"card.name")},get description(){return f(void 0,"card.description")},preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/blob/main/docs/card.md",getEntitySuggestion:(L,C)=>{let H=T1(L,C);return H?X.map(V=>({label:f(L,`editor.layout.${V}`),config:{type:`custom:${E1}`,layout:V,device:H}})):null}});window.loadCardHelpers?.();console.info(`%c ${E1} %c 0.0.3 `,"color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");
