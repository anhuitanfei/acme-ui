import{i as c,a as Lt,n as o,b as l,t as d,A as h,r as g,o as it}from"./desktop-DA7kSCX8.js";const Rt=c`
  :host {
    box-sizing: border-box;
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-body);
    line-height: var(--ui-leading-body);
    letter-spacing: var(--ui-tracking-body);
    color: var(--ui-color-label);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    -webkit-tap-highlight-color: transparent;
    -webkit-text-size-adjust: 100%;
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
  }

  ::selection {
    background: color-mix(in srgb, var(--ui-color-primary) 22%, transparent);
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-delay: 0ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
    }
  }
`,Wt=c`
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
`,p=[Rt,Wt],Kt=c`
  button,
  [role='button'] {
    min-height: 44px;
  }
`;let et=0,ft="",mt="";function Ie(){if(et++>0)return;ft=document.body.style.overflow,mt=document.body.style.paddingRight;const i=window.innerWidth-document.documentElement.clientWidth;i>0&&(document.body.style.paddingRight=`${i}px`),document.body.style.overflow="hidden"}function q(){et!==0&&(--et>0||(document.body.style.overflow=ft,document.body.style.paddingRight=mt))}function Fe(){let i=document.activeElement;for(;i?.shadowRoot?.activeElement;)i=i.shadowRoot.activeElement;return i}function Ve(i){i?.isConnected&&i.focus({preventScroll:!0})}const nt=new Set;let u=class extends Lt{emit(e,t){const a=e.startsWith("d-"),r=a?`m-${e.slice(2)}`:e;this.dispatchEvent(new CustomEvent(r,{detail:t,bubbles:!0,composed:!0})),a&&(nt.has(e)||(nt.add(e),globalThis.__UI_KIT_SILENCE_DEPRECATIONS__||console.warn(`[ui-kit] ${e} on mobile is deprecated; listen for ${r} instead.`)),this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})))}};const lt=(...i)=>i.filter(Boolean).join(" ");var Nt=Object.defineProperty,Yt=Object.getOwnPropertyDescriptor,pe=(i,e,t,a)=>{for(var r=a>1?void 0:a?Yt(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Nt(e,t,r),r};let L=class extends u{constructor(){super(...arguments),this.variant="tinted",this.size="md",this.block=!1,this.disabled=!1,this.loading=!1}render(){return l`<button
      part="button"
      class=${this.variant}
      type="button"
      ?disabled=${this.disabled||this.loading}
      aria-busy=${this.loading?"true":"false"}
    >
      ${this.loading?l`<span class="spinner" aria-hidden="true"></span>`:l`<slot name="icon"></slot>`}
      <slot></slot>
    </button>`}};L.styles=[p,c`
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
        gap: 6px;
        width: 100%;
        height: 44px;
        padding: 0 20px;
        border-radius: var(--ui-radius-control-lg);
        font-size: var(--ui-text-body);
        font-weight: 500;
        line-height: 1;
        letter-spacing: var(--ui-tracking-body);
        white-space: nowrap;
        transition:
          background-color var(--ui-duration-press) var(--ui-ease-standard),
          opacity var(--ui-duration-press) var(--ui-ease-standard),
          transform var(--ui-duration-press) var(--ui-ease-standard);
      }
      :host([size='lg']) button {
        height: 50px;
      }
      button:active:not(:disabled) {
        transform: scale(0.98);
        opacity: 0.86;
      }
      button:disabled {
        opacity: 0.35;
        transition: none;
      }
      .primary {
        background: linear-gradient(135deg, var(--ui-color-primary-hover), var(--ui-color-primary));
        color: var(--ui-color-primary-on);
        box-shadow: 0 2px 10px var(--ui-color-focus-ring);
      }
      .tinted {
        background: color-mix(in srgb, var(--ui-color-primary) 11%, transparent);
        color: var(--ui-color-primary);
      }
      .plain {
        background: transparent;
        color: var(--ui-color-primary);
      }
      .gray {
        background: var(--ui-color-fill-3);
        color: var(--ui-color-label);
      }
      .danger {
        background: color-mix(in srgb, var(--ui-color-system-red) 10%, transparent);
        color: var(--ui-color-system-red);
      }
      .spinner {
        width: 16px;
        height: 16px;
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
    `];pe([o({reflect:!0})],L.prototype,"variant",2);pe([o({reflect:!0})],L.prototype,"size",2);pe([o({type:Boolean,reflect:!0})],L.prototype,"block",2);pe([o({type:Boolean,reflect:!0})],L.prototype,"disabled",2);pe([o({type:Boolean,reflect:!0})],L.prototype,"loading",2);L=pe([d("m-button")],L);var At=Object.defineProperty,It=Object.getOwnPropertyDescriptor,yt=i=>{throw TypeError(i)},j=(i,e,t,a)=>{for(var r=a>1?void 0:a?It(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&At(e,t,r),r},Ft=(i,e,t)=>e.has(i)||yt("Cannot "+t),Le=(i,e,t)=>(Ft(i,e,"read from private field"),t?t.call(i):e.get(i)),Vt=(i,e,t)=>e.has(i)?yt("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),ae;let _t=0,b=class extends u{constructor(){super(...arguments),this.label="",this.hint="",this.value="",this.placeholder="",this.type="text",this.disabled=!1,this.invalid=!1,this.inset=!1,this.clearable=!1,Vt(this,ae,`m-input-hint-${++_t}`),this.onInput=e=>{this.value=e.target.value,this.emit("m-input",{value:this.value})},this.clear=()=>{this.value="",this.emit("m-input",{value:""}),this.renderRoot.querySelector("input")?.focus()}}render(){const e=l`<input
      id=${`${Le(this,ae)}-field`}
      type=${this.type}
      .value=${this.value}
      placeholder=${this.placeholder}
      ?disabled=${this.disabled}
      aria-invalid=${this.invalid?"true":"false"}
      aria-label=${this.label||this.placeholder}
      aria-describedby=${this.hint?Le(this,ae):h}
      @input=${this.onInput}
    />`,t=l`
      ${this.clearable&&this.value?l`<button class="clear" type="button" aria-label="Clear" @click=${this.clear}>
            <span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <path d="M6 6l12 12M18 6 6 18"></path>
              </svg>
            </span>
          </button>`:h}
    `;return l`
      ${this.inset?l`<div class="field" part="field">
            ${this.label?l`<span class="label" id=${`${Le(this,ae)}-label`}>${this.label}</span>`:h}
            <span class="leading"><slot name="icon"></slot></span>
            ${e} ${t}
          </div>`:l`
            ${this.label?l`<div class="label">${this.label}</div>`:h}
            <div class="field" part="field">
              <span class="leading"><slot name="icon"></slot></span>
              ${e} ${t}
            </div>
          `}
      ${this.hint||this.invalid?l`<div class="hint" id=${Le(this,ae)} part="hint" role=${this.invalid?"alert":h}>
            ${this.invalid?l`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M12 7.5v6M12 17h.01"></path>
                </svg>`:h}
            <span>${this.hint}</span>
          </div>`:h}
    `}};ae=new WeakMap;b.styles=[p,c`
      :host {
        display: block;
      }
      :host([disabled]) {
        opacity: 0.4;
        pointer-events: none;
      }
      .label {
        display: flex;
        align-items: center;
        margin: 0 2px 7px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        font-weight: 500;
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
      .field {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 44px;
        padding: 0 16px;
        border-radius: var(--ui-radius-md);
        border: 1px solid var(--ui-color-separator);
        background: var(--ui-color-grouped-surface);
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: inset 0 0 0 1px var(--ui-color-primary);
      }
      :host([invalid]) .field {
        border-color: var(--ui-color-system-red);
      }
      :host([invalid]) .field:focus-within {
        box-shadow: inset 0 0 0 1px var(--ui-color-system-red);
      }
      input {
        flex: 1;
        min-width: 0;
        height: 44px;
        border: 0;
        background: transparent;
        outline: none;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input::placeholder {
        color: var(--ui-color-placeholder);
      }
      .leading {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-label-2);
      }
      .leading:empty {
        display: none;
      }
      .clear {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: 0 -11px 0 -8px;
        flex: none;
        color: var(--ui-color-label-2);
      }
      .clear > span {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: var(--ui-color-fill-3);
        color: var(--ui-color-label-2);
      }
      .hint {
        display: flex;
        align-items: flex-start;
        gap: 4px;
        min-height: var(--ui-leading-footnote);
        margin: 4px 2px 0;
        padding: 0 14px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
      .hint svg {
        flex: none;
        margin-top: 2px;
      }
      :host([invalid]) .hint {
        color: var(--ui-color-system-red);
      }
      :host([inset]) {
        position: relative;
        border-radius: 10px;
        background: var(--ui-color-grouped-surface);
      }
      :host([inset])::after {
        content: '';
        position: absolute;
        left: 16px;
        right: 0;
        bottom: 0;
        height: 1px;
        background: var(--ui-color-separator);
      }
      :host([inset]:last-child)::after {
        display: none;
      }
      :host([inset]) .label {
        margin: 0;
        flex: none;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        font-weight: 400;
        color: var(--ui-color-label);
      }
      :host([inset]) .field {
        min-height: 44px;
        padding: 0 16px;
        border: 0;
        border-radius: 0;
        background: transparent;
      }
      :host([inset][invalid]) .field {
        box-shadow: inset 0 0 0 1px var(--ui-color-system-red);
      }
      :host([inset]) .field:focus-within {
        box-shadow: inset 0 0 0 2px var(--ui-color-primary);
      }
      :host([inset][invalid]) .field:focus-within {
        box-shadow: inset 0 0 0 2px var(--ui-color-system-red);
      }
      :host([inset]) input {
        text-align: right;
        height: 44px;
      }
      :host([inset]) .hint {
        margin: 0;
        padding: 0 16px 8px;
      }
    `];j([o()],b.prototype,"label",2);j([o()],b.prototype,"hint",2);j([o()],b.prototype,"value",2);j([o()],b.prototype,"placeholder",2);j([o()],b.prototype,"type",2);j([o({type:Boolean,reflect:!0})],b.prototype,"disabled",2);j([o({type:Boolean,reflect:!0})],b.prototype,"invalid",2);j([o({type:Boolean,reflect:!0})],b.prototype,"inset",2);j([o({type:Boolean})],b.prototype,"clearable",2);b=j([d("m-input")],b);var Ut=Object.defineProperty,Xt=Object.getOwnPropertyDescriptor,_e=(i,e,t,a)=>{for(var r=a>1?void 0:a?Xt(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Ut(e,t,r),r};let oe=class extends u{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.label="",this.toggle=()=>{this.disabled||(this.checked=!this.checked,this.emit("m-change",{checked:this.checked}))}}render(){return l`<button
      class="control"
      part="switch"
      type="button"
      role="switch"
      aria-checked=${this.checked?"true":"false"}
      aria-label=${this.label||"Switch"}
      ?disabled=${this.disabled}
      @click=${this.toggle}
    >
      <span class="track" part="track">
        <span class="knob" aria-hidden="true"></span>
      </span>
    </button>`}};oe.styles=[p,c`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      :host([disabled]) {
        opacity: 0.4;
        pointer-events: none;
      }
      .control {
        position: relative;
        display: inline-flex;
        align-items: center;
        width: 51px;
        height: 44px;
        padding: 0;
        flex: none;
      }
      .track {
        position: relative;
        width: 51px;
        height: 31px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-switch-off);
        transition: background-color var(--ui-duration-base) var(--ui-ease-standard);
      }
      .control[aria-checked='true'] .track {
        background: linear-gradient(135deg, var(--ui-color-primary-hover), var(--ui-color-primary));
        box-shadow: 0 2px 8px var(--ui-color-focus-ring);
      }
      .knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 27px;
        height: 27px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 3px 8px rgb(0 0 0 / 0.18), 0 0 0 0.5px rgb(0 0 0 / 0.04);
        transition:
          transform var(--ui-duration-base) var(--ui-ease-standard),
          width var(--ui-duration-base) var(--ui-ease-standard);
      }
      .control[aria-checked='true'] .knob {
        transform: translateX(20px);
      }
      .control:active .knob {
        width: 29px;
      }
      .control[aria-checked='true']:active .knob {
        transform: translateX(18px);
      }
      button:disabled {
        opacity: 0.4;
      }
      @media (prefers-reduced-motion: reduce) {
        .track,
        .knob {
          transition: none;
        }
        .control:active .knob {
          width: 27px;
        }
      }
    `];_e([o({type:Boolean,reflect:!0})],oe.prototype,"checked",2);_e([o({type:Boolean,reflect:!0})],oe.prototype,"disabled",2);_e([o()],oe.prototype,"label",2);oe=_e([d("m-switch")],oe);var Ht=Object.defineProperty,Gt=Object.getOwnPropertyDescriptor,Ue=(i,e,t,a)=>{for(var r=a>1?void 0:a?Gt(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Ht(e,t,r),r};let se=class extends u{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.label="",this.toggle=()=>{this.disabled||(this.checked=!this.checked,this.emit("m-change",{checked:this.checked}))}}render(){return l`<button
      part="checkbox"
      type="button"
      role="checkbox"
      aria-checked=${this.checked?"true":"false"}
      ?disabled=${this.disabled}
      @click=${this.toggle}
    >
      <span class="box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="m5 12.5 4.5 4.5L19 7"></path>
        </svg>
      </span>
      <span class="label">${this.label}</span>
    </button>`}};se.styles=[p,c`
      :host {
        display: block;
        position: relative;
      }
      button {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 44px;
        padding: 0 16px;
        text-align: left;
      }
      :host(:not(:last-child)) button::after {
        content: '';
        position: absolute;
        left: 16px;
        right: 0;
        bottom: 0;
        height: 1px;
        background: var(--ui-color-separator);
      }
      .box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        flex: none;
        border-radius: 6px;
        border: 1.5px solid var(--ui-color-label-3);
        background: var(--ui-color-grouped-surface);
        color: var(--ui-color-primary-on);
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-press) var(--ui-ease-standard);
      }
      .box svg {
        width: 15px;
        height: 15px;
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
        transform: scale(0.92);
      }
      button:disabled {
        opacity: 0.4;
      }
      .label {
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
      }
    `];Ue([o({type:Boolean,reflect:!0})],se.prototype,"checked",2);Ue([o({type:Boolean,reflect:!0})],se.prototype,"disabled",2);Ue([o()],se.prototype,"label",2);se=Ue([d("m-checkbox")],se);var Zt=Object.defineProperty,Jt=Object.getOwnPropertyDescriptor,Xe=(i,e,t,a)=>{for(var r=a>1?void 0:a?Jt(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Zt(e,t,r),r};let ne=class extends u{constructor(){super(...arguments),this.options=[],this.value="",this.label=""}choose(e){this.value=e,this.emit("m-change",{value:e})}render(){return l`<div class="group" role="radiogroup" aria-label=${this.label||h}>
      ${this.options.map(e=>l`<button
          class="row"
          type="button"
          role="radio"
          aria-checked=${e.value===this.value?"true":"false"}
          @click=${()=>this.choose(e.value)}
        >
          <span class="text">
            <span class="label">${e.label}</span>
            ${e.description?l`<span class="description">${e.description}</span>`:h}
          </span>
          <span class="mark" aria-hidden="true"><span class="dot"></span></span>
        </button>`)}
    </div>`}};ne.styles=[p,c`
      :host {
        display: block;
      }
      .group {
        border-radius: 10px;
        background: var(--ui-color-grouped-surface);
        overflow: hidden;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 44px;
        padding: 0 16px;
        text-align: left;
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .row:last-child {
        border-bottom: 0;
      }
      .row:has(.description) {
        padding-top: 7px;
        padding-bottom: 7px;
      }
      .row:active {
        background: color-mix(in srgb, var(--ui-color-label) 6%, var(--ui-color-grouped-surface));
      }
      .text {
        flex: 1;
      }
      .label {
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
      }
      .description {
        display: block;
        margin-top: 1px;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: var(--ui-color-label-2);
      }
      .mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        flex: none;
        border-radius: 50%;
        border: 1.5px solid var(--ui-color-label-3);
        transition: border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--ui-color-primary);
        transform: scale(0);
        transition: transform var(--ui-duration-base) var(--ui-ease-spring);
      }
      .row[aria-checked='true'] .mark {
        border-color: var(--ui-color-primary);
      }
      .row[aria-checked='true'] .dot {
        transform: scale(1);
      }
    `];Xe([o({attribute:!1})],ne.prototype,"options",2);Xe([o()],ne.prototype,"value",2);Xe([o()],ne.prototype,"label",2);ne=Xe([d("m-radio-group")],ne);var Qt=Object.defineProperty,ei=Object.getOwnPropertyDescriptor,rt=(i,e,t,a)=>{for(var r=a>1?void 0:a?ei(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Qt(e,t,r),r};let Oe=class extends u{constructor(){super(...arguments),this.options=[],this.value=""}choose(e){e!==this.value&&(this.value=e,this.emit("m-change",{value:e}))}render(){const e=this.options.slice(0,5),t=Math.max(0,e.findIndex(a=>a.value===this.value));return l`<div
      class="track"
      role="tablist"
      style=${`--count:${Math.max(1,e.length)};--index:${t}`}
    >
      <span class="thumb" aria-hidden="true"></span>
      ${e.map(a=>l`<button
          type="button"
          role="tab"
          aria-selected=${a.value===this.value?"true":"false"}
          @click=${()=>this.choose(a.value)}
        >
          ${a.label}
        </button>`)}
    </div>`}};Oe.styles=[p,c`
      :host {
        display: block;
        min-height: 44px;
      }
      .track {
        position: relative;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        height: 36px;
        padding: 2px;
        margin: 4px 0;
        border-radius: 9px;
        background: var(--ui-color-fill-3);
        --count: 1;
        --index: 0;
      }
      .thumb {
        position: absolute;
        top: 2px;
        bottom: 2px;
        left: 2px;
        width: calc((100% - 4px) / var(--count));
        border-radius: 7px;
        background: var(--ui-color-segmented-thumb);
        box-shadow: var(--ui-shadow-2);
        transform: translateX(calc(var(--index) * 100%));
        transition: transform var(--ui-duration-segment) var(--ui-ease-standard);
      }
      button {
        position: relative;
        z-index: 1;
        min-height: 32px;
        border-radius: 7px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        font-weight: 500;
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
        transition: color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button[aria-selected='true'] {
        color: var(--ui-color-label);
      }
      button:focus-visible {
        outline-offset: -2px;
      }
      button::after {
        content: '';
        position: absolute;
        inset: -6px 0;
      }
      @media (prefers-reduced-motion: reduce) {
        .thumb {
          transition: none;
        }
      }
    `];rt([o({attribute:!1})],Oe.prototype,"options",2);rt([o()],Oe.prototype,"value",2);Oe=rt([d("m-segmented")],Oe);var ti=Object.defineProperty,ii=Object.getOwnPropertyDescriptor,Pe=(i,e,t,a)=>{for(var r=a>1?void 0:a?ii(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&ti(e,t,r),r};let Q=class extends u{constructor(){super(...arguments),this.value="",this.placeholder="Search",this.cancelLabel="",this.showCancel=!1,this.onInput=e=>{this.value=e.target.value,this.emit("m-search",{value:this.value})},this.clear=()=>{this.value="",this.emit("m-search",{value:""}),this.renderRoot.querySelector("input")?.focus()},this.cancel=()=>{this.emit("m-cancel",{})}}render(){return l`<div class="row">
      <div class="field">
        <span class="icon" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m16 16 4 4"></path>
          </svg>
        </span>
        <input
          type="search"
          .value=${this.value}
          placeholder=${this.placeholder}
          aria-label=${this.placeholder}
          @input=${this.onInput}
        />
        ${this.value?l`<button class="clear" type="button" aria-label="Clear search" @click=${this.clear}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
                <path d="M6 6l12 12M18 6 6 18"></path>
              </svg>
            </button>`:""}
      </div>
      ${this.showCancel?l`<button class="cancel" type="button" @click=${this.cancel}>${this.cancelLabel||"Cancel"}</button>`:""}
    </div>`}};Q.styles=[p,c`
      :host {
        display: block;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 44px;
      }
      .field {
        display: flex;
        align-items: center;
        gap: 6px;
        flex: 1;
        height: 36px;
        padding: 0 8px;
        border-radius: 10px;
        background: var(--ui-color-fill-3);
      }
      .field:focus-within {
        box-shadow: 0 0 0 3px var(--ui-color-focus-ring);
      }
      .icon {
        display: inline-flex;
        color: var(--ui-color-label-2);
      }
      input {
        flex: 1;
        min-width: 0;
        height: 34px;
        border: 0;
        background: transparent;
        outline: none;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input::placeholder {
        color: var(--ui-color-label-3);
      }
      .clear {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: var(--ui-color-fill-3);
        color: var(--ui-color-label-2);
      }
      .clear::after {
        content: '';
        position: absolute;
        inset: -3px;
      }
      .cancel {
        flex: none;
        min-height: 44px;
        padding: 0 2px;
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-primary);
      }
    `];Pe([o()],Q.prototype,"value",2);Pe([o()],Q.prototype,"placeholder",2);Pe([o({attribute:"cancel-label"})],Q.prototype,"cancelLabel",2);Pe([o({type:Boolean,attribute:"show-cancel"})],Q.prototype,"showCancel",2);Q=Pe([d("m-search-bar")],Q);var ri=Object.defineProperty,ai=Object.getOwnPropertyDescriptor,xt=i=>{throw TypeError(i)},ue=(i,e,t,a)=>{for(var r=a>1?void 0:a?ai(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&ri(e,t,r),r},kt=(i,e,t)=>e.has(i)||xt("Cannot "+t),F=(i,e,t)=>(kt(i,e,"read from private field"),t?t.call(i):e.get(i)),ct=(i,e,t)=>e.has(i)?xt("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),oi=(i,e,t,a)=>(kt(i,e,"write to private field"),e.set(i,t),t),U,we;let R=class extends u{constructor(){super(...arguments),this.title="",this.backLabel="",this.largeTitle=!1,this.collapsed=!1,this.hasLargeSlot=!1,this.onLargeSlotChange=e=>{const t=e.target;this.hasLargeSlot=t.assignedNodes().length>0,this.toggleAttribute("data-large-slot",this.hasLargeSlot)},ct(this,U,null),ct(this,we,()=>{const e=F(this,U)instanceof Window?window.scrollY:F(this,U)?.scrollTop??0,t=e>52;t!==this.collapsed&&(this.collapsed=t),this.toggleAttribute("data-collapsed",t),this.toggleAttribute("data-scrolled",e>0)}),this.back=()=>this.emit("m-back",{})}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>{let e=this.parentElement;for(;e&&e!==document.body;){const t=getComputedStyle(e).overflowY;if(t==="auto"||t==="scroll")break;e=e.parentElement}oi(this,U,e??window),F(this,U).addEventListener("scroll",F(this,we),{passive:!0}),F(this,we).call(this)})}disconnectedCallback(){super.disconnectedCallback(),F(this,U)?.removeEventListener("scroll",F(this,we))}render(){return l`
      <div class="bar" part="bar">
        ${this.backLabel?l`<button class="back" type="button" @click=${this.back} aria-label=${this.backLabel}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m14.5 6-6 6 6 6"></path>
              </svg>
              <span class="back-label">${this.backLabel}</span>
            </button>`:l`<slot name="leading"></slot>`}
        <div class="center">${this.title}</div>
        <div class="actions"><slot name="actions"></slot></div>
      </div>
      ${this.largeTitle?l`<div class="large">
            <h1>${this.title}</h1>
            <div class="large-slot" ?hidden=${!this.hasLargeSlot}>
              <slot @slotchange=${this.onLargeSlotChange}></slot>
            </div>
          </div>`:l`<slot></slot>`}
    `}};U=new WeakMap;we=new WeakMap;R.styles=[p,c`
      :host {
        display: block;
        position: sticky;
        top: 0;
        z-index: var(--ui-z-sticky);
        background: color-mix(in srgb, var(--ui-color-grouped-bg) 82%, transparent);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
        transition: border-color var(--ui-duration-fast) var(--ui-ease-standard);
        border-bottom: 1px solid transparent;
      }
      :host([data-scrolled]) {
        border-bottom-color: var(--ui-color-separator);
      }
      @media (prefers-reduced-transparency: reduce) {
        :host {
          background: var(--ui-color-grouped-bg);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
      }
      .bar {
        position: relative;
        display: flex;
        align-items: center;
        height: var(--ui-layout-mobile-nav);
        padding: 0 8px;
      }
      .back {
        display: inline-flex;
        align-items: center;
        gap: 1px;
        min-width: 44px;
        height: 44px;
        padding: 0 8px;
        color: var(--ui-color-primary);
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        z-index: 1;
      }
      .back svg {
        margin-left: -6px;
      }
      .back-label {
        max-width: 90px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .center {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-headline);
        color: var(--ui-color-label);
        white-space: nowrap;
        opacity: 0;
        transition: opacity var(--ui-duration-base) var(--ui-ease-standard);
        pointer-events: none;
      }
      :host(:not([large-title])) .center,
      :host([data-collapsed]) .center {
        opacity: 1;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-left: auto;
        z-index: 1;
      }
      .large {
        max-height: 52px;
        padding: 0 16px;
        overflow: hidden;
        transition:
          max-height var(--ui-duration-base) var(--ui-ease-standard),
          opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      :host([data-large-slot]) .large {
        max-height: 240px;
      }
      .large h1 {
        margin: 0;
        padding: 0 0 11px;
        font-size: var(--ui-text-large-title);
        line-height: var(--ui-leading-large-title);
        font-weight: 400;
        letter-spacing: var(--ui-tracking-large-title);
        color: var(--ui-color-label);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      :host([data-collapsed]) .large {
        max-height: 0;
        opacity: 0;
      }
      :host(:not([large-title])) .large {
        display: none;
      }
      .large-slot {
        padding-bottom: 10px;
      }
      .large-slot[hidden] {
        display: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .large,
        .center {
          transition: none;
        }
      }
    `];ue([o()],R.prototype,"title",2);ue([o({attribute:"back-label"})],R.prototype,"backLabel",2);ue([o({type:Boolean,reflect:!0,attribute:"large-title"})],R.prototype,"largeTitle",2);ue([g()],R.prototype,"collapsed",2);ue([g()],R.prototype,"hasLargeSlot",2);R=ue([d("m-nav-bar")],R);var si=Object.defineProperty,ni=Object.getOwnPropertyDescriptor,at=(i,e,t,a)=>{for(var r=a>1?void 0:a?ni(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&si(e,t,r),r};const dt={home:'<path d="M4 10.5 12 4l8 6.5V20H4z"></path><path d="M9.5 20v-6h5v6"></path>',search:'<circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path>',bell:'<path d="M6 10a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6Z"></path><path d="M10 19a2 2 0 0 0 4 0"></path>',user:'<circle cx="12" cy="8" r="3.5"></circle><path d="M5 20a7 7 0 0 1 14 0"></path>',grid:'<rect x="4" y="4" width="7" height="7" rx="2"></rect><rect x="13" y="4" width="7" height="7" rx="2"></rect><rect x="4" y="13" width="7" height="7" rx="2"></rect><rect x="13" y="13" width="7" height="7" rx="2"></rect>',play:'<circle cx="12" cy="12" r="8.5"></circle><path d="m10 8.5 6 3.5-6 3.5z"></path>',library:'<path d="M5 4.5h4v15H5zM11 4.5h4v15h-4z"></path><path d="m17.5 5 2.5 13.5"></path>'};let De=class extends u{constructor(){super(...arguments),this.items=[],this.value=""}choose(e){e.id!==this.value&&(this.value=e.id,this.emit("m-change",{value:e.id}))}render(){return l`<div class="bar" role="tablist">
      ${this.items.map(e=>l`<button
          class="item"
          type="button"
          role="tab"
          aria-selected=${e.id===this.value?"true":"false"}
          @click=${()=>this.choose(e)}
        >
          <span class="icon">
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              ${it(dt[e.icon??"grid"]??dt.grid)}
            </svg>
            ${e.badge!==void 0?l`<span class="badge">${e.badge}</span>`:h}
          </span>
          <span>${e.label}</span>
        </button>`)}
    </div>`}};De.styles=[p,c`
      :host {
        display: block;
      }
      .bar {
        display: flex;
        height: calc(var(--ui-layout-mobile-tabbar) + env(safe-area-inset-bottom, 0px));
        padding-bottom: env(safe-area-inset-bottom, 0px);
        border-top: 1px solid var(--ui-color-separator);
        background: color-mix(in srgb, var(--ui-color-grouped-bg) 86%, transparent);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
      }
      @media (prefers-reduced-transparency: reduce) {
        .bar {
          background: var(--ui-color-grouped-bg);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
      }
      .item {
        position: relative;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        min-height: 44px;
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-caption-2);
        line-height: var(--ui-leading-caption-2);
        font-weight: 500;
        letter-spacing: var(--ui-tracking-caption-2);
        transition: color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .item[aria-selected='true'] {
        color: var(--ui-color-primary);
      }
      .item:active {
        opacity: 0.6;
      }
      .icon {
        position: relative;
        display: inline-flex;
      }
      .badge {
        position: absolute;
        top: -5px;
        left: 13px;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-system-red);
        color: var(--ui-color-danger-on);
        font-size: var(--ui-text-caption-2);
        line-height: 17px;
        text-align: center;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
    `];at([o({attribute:!1})],De.prototype,"items",2);at([o()],De.prototype,"value",2);De=at([d("m-tab-bar")],De);var li=Object.defineProperty,ci=Object.getOwnPropertyDescriptor,w=(i,e,t,a)=>{for(var r=a>1?void 0:a?ci(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&li(e,t,r),r};let v=class extends u{constructor(){super(...arguments),this.title="",this.subtitle="",this.value="",this.interactive=!1,this.chevron=!1,this.large=!1,this.last=!1,this.iconTone="primary",this.hasIcon=!1,this.iconMedia=!1,this.onIconSlotChange=e=>{const t=e.target.assignedElements({flatten:!0});this.hasIcon=t.length>0,this.iconMedia=t.some(a=>a.tagName==="M-AVATAR"||a.tagName==="IMG")},this.select=()=>{this.emit("m-select",{title:this.title})},this.onKey=e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.select())}}render(){return l`<div
      class=${lt("cell",this.subtitle&&"has-subtitle",this.hasIcon&&"has-icon")}
      part="cell"
      role=${this.interactive?"button":h}
      tabindex=${this.interactive?"0":h}
      @click=${this.interactive?this.select:h}
      @keydown=${this.interactive?this.onKey:h}
    >
      <span class=${lt("icon",this.iconTone!=="primary"&&`tone-${this.iconTone}`,this.iconMedia&&"media")} ?hidden=${!this.hasIcon}>
        <slot name="icon" @slotchange=${this.onIconSlotChange}></slot>
      </span>
      <span class="text">
        <span class="title">${this.title}</span>
        ${this.subtitle?l`<span class="subtitle">${this.subtitle}</span>`:h}
      </span>
      ${this.value?l`<span class="value">${this.value}</span>`:h}
      <span class="trailing"><slot name="trailing"></slot></span>
      ${this.chevron?l`<span class="chevron" aria-hidden="true">
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="m1 1 6 5.5L1 12"></path>
            </svg>
          </span>`:h}
    </div>`}};v.styles=[p,c`
      :host {
        display: block;
      }
      .cell {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: var(--ui-layout-mobile-cell);
        padding: 0 16px;
        background: var(--ui-color-grouped-surface);
        text-align: left;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .cell.has-subtitle {
        min-height: var(--ui-layout-mobile-cell-large);
        padding-top: 8px;
        padding-bottom: 8px;
      }
      :host([large]) .cell {
        min-height: var(--ui-layout-mobile-cell-large);
      }
      :host([interactive]) .cell {
        cursor: pointer;
      }
      :host([interactive]) .cell:active,
      :host([pressed]) .cell {
        background: color-mix(in srgb, var(--ui-color-label) 6%, var(--ui-color-grouped-surface));
      }
      .cell::after {
        content: '';
        position: absolute;
        left: 16px;
        right: 0;
        bottom: 0;
        height: 1px;
        background: var(--ui-color-separator);
      }
      .cell.has-icon::after {
        left: 64px;
      }
      :host([last]) .cell::after,
      :host(:last-child) .cell::after {
        display: none;
      }
      .icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 29px;
        height: 29px;
        flex: none;
        border-radius: 7px;
        background: color-mix(in srgb, var(--ui-color-primary) 12%, transparent);
        color: var(--ui-color-primary);
      }
      .icon.tone-violet {
        background: var(--ui-color-accent-violet-soft);
        color: var(--ui-color-accent-violet);
      }
      .icon.tone-mint {
        background: var(--ui-color-accent-mint-soft);
        color: var(--ui-color-accent-mint);
      }
      .icon.tone-orange {
        background: var(--ui-color-accent-orange-soft);
        color: var(--ui-color-accent-orange);
      }
      .icon.tone-sky {
        background: var(--ui-color-accent-sky-soft);
        color: var(--ui-color-accent-sky);
      }
      .icon.tone-lemon {
        background: var(--ui-color-accent-lemon-soft);
        color: var(--ui-color-accent-lemon);
      }
      .icon.tone-pink {
        background: var(--ui-color-accent-pink-soft);
        color: var(--ui-color-accent-pink);
      }
      .icon.tone-lavender {
        background: var(--ui-color-accent-lavender-soft);
        color: var(--ui-color-accent-lavender);
      }
      .icon.media {
        width: auto;
        height: auto;
        background: none;
        border-radius: 0;
        color: inherit;
      }
      .icon[hidden] {
        display: none;
      }
      .text {
        flex: 1;
        min-width: 0;
      }
      .title {
        display: block;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .subtitle {
        display: block;
        margin-top: 1px;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: var(--ui-color-label-2);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value {
        flex: none;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label-2);
      }
      .chevron {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-label-3);
      }
      .trailing {
        display: inline-flex;
        flex: none;
      }
      .trailing:empty {
        display: none;
      }
    `];w([o()],v.prototype,"title",2);w([o()],v.prototype,"subtitle",2);w([o()],v.prototype,"value",2);w([o({type:Boolean,reflect:!0})],v.prototype,"interactive",2);w([o({type:Boolean,reflect:!0})],v.prototype,"chevron",2);w([o({type:Boolean,reflect:!0})],v.prototype,"large",2);w([o({type:Boolean,reflect:!0})],v.prototype,"last",2);w([o({reflect:!0,attribute:"icon-tone"})],v.prototype,"iconTone",2);w([g()],v.prototype,"hasIcon",2);w([g()],v.prototype,"iconMedia",2);v=w([d("m-list-cell")],v);var di=Object.defineProperty,pi=Object.getOwnPropertyDescriptor,he=(i,e,t,a)=>{for(var r=a>1?void 0:a?pi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&di(e,t,r),r};let ui=0,W=class extends u{constructor(){super(...arguments),this.header="",this.footer="",this.collapsible=!1,this.internalOpen=!0,this.regionId=`m-list-section-${++ui}`}isOpen(){return this.open??this.internalOpen}toggle(){if(!this.collapsible)return;const e=!this.isOpen();this.open===void 0&&(this.internalOpen=e),this.emit("m-toggle",{open:e})}render(){const e=this.isOpen();return l`
      ${this.collapsible?l`<button
            type="button"
            class="header toggle"
            part="header"
            ?hidden=${!this.header}
            aria-expanded=${e?"true":"false"}
            aria-controls=${this.regionId}
            @click=${()=>this.toggle()}
          >
            <span class="chevron" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>
            </span>
            <span>${this.header}</span>
          </button>`:l`<div class="header" part="header" ?hidden=${!this.header}>${this.header}</div>`}
      <div class=${`region ${e?"":"closed"}`} id=${this.regionId} ?inert=${!e}>
        <div class="region-inner">
          <div class="card" part="card"><slot></slot></div>
        </div>
      </div>
      <div class="footer" part="footer" ?hidden=${!this.footer}>${this.footer}</div>
    `}};W.styles=[p,c`
      :host {
        display: block;
        margin: 0 16px 32px;
      }
      .header {
        padding: 0 16px 7px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-footnote);
        text-transform: uppercase;
        color: var(--ui-color-label-2);
      }
      .header.toggle {
        display: flex;
        align-items: center;
        gap: 3px;
        width: 100%;
        margin: 0;
        background: none;
        font-family: inherit;
        text-align: left;
        cursor: pointer;
      }
      .header.toggle:focus-visible {
        outline: 2px solid var(--ui-color-primary);
        outline-offset: 2px;
        border-radius: 4px;
      }
      .header .chevron {
        display: inline-flex;
        flex: none;
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .header[aria-expanded='false'] .chevron {
        transform: rotate(-90deg);
      }
      .region {
        display: grid;
        grid-template-rows: 1fr;
        transition: grid-template-rows var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .region.closed {
        grid-template-rows: 0fr;
      }
      .region-inner {
        overflow: hidden;
      }
      @media (prefers-reduced-motion: reduce) {
        .region,
        .header .chevron {
          transition: none;
        }
      }
      .card {
        overflow: hidden;
        border-radius: 10px;
        background: var(--ui-color-grouped-surface);
      }
      .footer {
        padding: 7px 16px 0;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
      .header[hidden],
      .footer[hidden] {
        display: none;
      }
    `];he([o()],W.prototype,"header",2);he([o()],W.prototype,"footer",2);he([o({type:Boolean,reflect:!0})],W.prototype,"collapsible",2);he([o({attribute:"open",type:Boolean})],W.prototype,"open",2);he([g()],W.prototype,"internalOpen",2);W=he([d("m-list-section")],W);var hi=Object.defineProperty,gi=Object.getOwnPropertyDescriptor,wt=i=>{throw TypeError(i)},ge=(i,e,t,a)=>{for(var r=a>1?void 0:a?gi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&hi(e,t,r),r},$t=(i,e,t)=>e.has(i)||wt("Cannot "+t),fe=(i,e,t)=>($t(i,e,"read from private field"),e.get(i)),Re=(i,e,t)=>e.has(i)?wt("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),V=(i,e,t,a)=>($t(i,e,"write to private field"),e.set(i,t),t),Ke,Ne,$e,X;let K=class extends u{constructor(){super(...arguments),this.open=!1,this.title="",this.detent="medium",this.dragging=!1,this.offset=0,Re(this,Ke,0),Re(this,Ne,0),Re(this,$e,null),Re(this,X,!1),this.onKey=e=>{e.key==="Escape"&&(e.preventDefault(),this.close())},this.trapFocus=e=>{if(e.key!=="Tab")return;const t=this.renderRoot.querySelector(".panel");if(!t)return;const a=[...t.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(qe=>qe.offsetParent!==null||qe===this.renderRoot.activeElement);if(!a.length){e.preventDefault(),t.focus();return}const r=this.renderRoot.activeElement,s=a[0],n=a[a.length-1];e.shiftKey&&(r===s||!t.contains(r))?(e.preventDefault(),n.focus()):!e.shiftKey&&(r===n||!t.contains(r))&&(e.preventDefault(),s.focus())},this.close=()=>{this.open=!1,this.emit("m-close",{})},this.dragStart=e=>{const t=this.renderRoot.querySelector(".panel");t&&(V(this,Ke,e.clientY),V(this,Ne,t.getBoundingClientRect().height),this.dragging=!0,e.currentTarget.setPointerCapture(e.pointerId))},this.dragMove=e=>{this.dragging&&(this.offset=Math.max(0,e.clientY-fe(this,Ke)))},this.dragEnd=e=>{if(!this.dragging)return;this.dragging=!1;const t=Math.max(80,fe(this,Ne)*.3);this.offset>t?this.close():this.offset=0;const a=e.currentTarget;a.hasPointerCapture?.(e.pointerId)&&a.releasePointerCapture(e.pointerId)}}updated(e){e.has("open")&&(this.open?(this.offset=0,V(this,$e,Fe()),Ie(),V(this,X,!0),document.addEventListener("keydown",this.onKey),requestAnimationFrame(()=>{this.renderRoot.querySelector(".close")?.focus()})):(document.removeEventListener("keydown",this.onKey),fe(this,X)&&(q(),V(this,X,!1)),Ve(fe(this,$e)),V(this,$e,null)))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onKey),fe(this,X)&&(q(),V(this,X,!1))}render(){return l`
      <div
        class="scrim"
        part="scrim"
        @pointerdown=${e=>{e.target===e.currentTarget&&this.close()}}
      >
        <div
          class=${`panel ${this.dragging?"dragging":""}`}
          part="panel"
          role="dialog"
          aria-modal="true"
          aria-label=${this.title}
          tabindex="-1"
          style=${`--m-sheet-drag:${this.offset}px`}
          @keydown=${this.trapFocus}
        >
          <div
            class="grabber-area"
            @pointerdown=${this.dragStart}
            @pointermove=${this.dragMove}
            @pointerup=${this.dragEnd}
            @pointercancel=${this.dragEnd}
          >
            <span class="grabber" aria-hidden="true"></span>
          </div>
          <div class="head">
            <div class="title">${this.title}</div>
            <button class="close" type="button" aria-label="Close" @click=${this.close}>
              <span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M6 6l12 12M18 6 6 18"></path>
                </svg>
              </span>
            </button>
          </div>
          <div class="body"><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </div>
      </div>
    `}};Ke=new WeakMap;Ne=new WeakMap;$e=new WeakMap;X=new WeakMap;K.styles=[p,c`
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
        align-items: flex-end;
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 86%;
        max-height: 86%;
        padding-bottom: env(safe-area-inset-bottom, 0px);
        border-radius: 12px 12px 0 0;
        background: var(--ui-color-surface-raised);
        animation: sheet-up var(--ui-duration-slow) var(--ui-ease-emphasized);
        transform: translateY(var(--m-sheet-drag, 0px));
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      :host([detent='medium']) .panel {
        height: 50%;
        max-height: 50%;
      }
      .panel.dragging {
        transition: none;
      }
      .panel:focus {
        outline: none;
      }
      @keyframes sheet-up {
        from {
          transform: translateY(100%);
        }
      }
      .grabber-area {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 24px;
        flex: none;
        cursor: grab;
        touch-action: none;
      }
      .grabber {
        width: 36px;
        height: 5px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-grabber);
      }
      .head {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 20px 6px;
        flex: none;
      }
      .title {
        flex: 1;
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-headline);
        color: var(--ui-color-label);
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: -8px -8px -8px 0;
        flex: none;
        color: var(--ui-color-label-2);
      }
      .close > span {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: var(--ui-color-fill-3);
      }
      .body {
        overflow: auto;
        padding: 6px 20px 20px;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label-2);
      }
      .footer {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 0 20px 12px;
      }
      .footer:empty {
        display: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .scrim,
        .panel {
          animation: fade-in var(--ui-duration-fast) linear;
        }
        .panel,
        .panel.dragging {
          transition: none;
        }
      }
    `];ge([o({type:Boolean,reflect:!0})],K.prototype,"open",2);ge([o()],K.prototype,"title",2);ge([o({reflect:!0})],K.prototype,"detent",2);ge([g()],K.prototype,"dragging",2);ge([g()],K.prototype,"offset",2);K=ge([d("m-sheet")],K);var vi=Object.defineProperty,bi=Object.getOwnPropertyDescriptor,zt=i=>{throw TypeError(i)},ve=(i,e,t,a)=>{for(var r=a>1?void 0:a?bi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&vi(e,t,r),r},jt=(i,e,t)=>e.has(i)||zt("Cannot "+t),Ze=(i,e,t)=>(jt(i,e,"read from private field"),e.get(i)),pt=(i,e,t)=>e.has(i)?zt("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),me=(i,e,t,a)=>(jt(i,e,"write to private field"),e.set(i,t),t),ze,H;let N=class extends u{constructor(){super(...arguments),this.open=!1,this.title="",this.message="",this.items=[],this.cancelLabel="Cancel",pt(this,ze,null),pt(this,H,!1),this.close=()=>{this.open=!1,this.emit("m-close",{})},this.onKey=e=>{e.key==="Escape"&&(e.preventDefault(),this.close())},this.trapFocus=e=>{if(e.key!=="Tab")return;const t=this.renderRoot.querySelector(".wrap");if(!t)return;const a=[...t.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')];if(!a.length)return;const r=this.renderRoot.activeElement,s=a[0],n=a[a.length-1];e.shiftKey&&(r===s||!t.contains(r))?(e.preventDefault(),n.focus()):!e.shiftKey&&(r===n||!t.contains(r))&&(e.preventDefault(),s.focus())}}choose(e){this.emit("m-action",{id:e.id}),this.close()}updated(e){e.has("open")&&(this.open?(me(this,ze,Fe()),Ie(),me(this,H,!0),document.addEventListener("keydown",this.onKey),requestAnimationFrame(()=>{this.renderRoot.querySelector(".cancel")?.focus()})):(document.removeEventListener("keydown",this.onKey),Ze(this,H)&&(q(),me(this,H,!1)),Ve(Ze(this,ze)),me(this,ze,null)))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onKey),Ze(this,H)&&(q(),me(this,H,!1))}render(){const e=[...this.items].sort((t,a)=>+!!a.danger-+!!t.danger).slice(0,6);return l`
      <div
        class="scrim"
        part="scrim"
        @pointerdown=${t=>{t.target===t.currentTarget&&this.close()}}
      >
        <div class="wrap" @keydown=${this.trapFocus}>
          <div class="card" role="dialog" aria-modal="true" aria-label=${this.title||"Actions"}>
            ${this.title||this.message?l`<div class="head">
                  ${this.title?l`<div class="title">${this.title}</div>`:h}
                  ${this.message?l`<div class="message">${this.message}</div>`:h}
                </div>`:h}
            ${e.map(t=>l`<button
                class=${`item ${t.danger?"danger":""}`}
                type="button"
                @click=${()=>this.choose(t)}
              >
                ${t.label}
              </button>`)}
          </div>
          <button class="cancel" type="button" @click=${this.close}>${this.cancelLabel}</button>
        </div>
      </div>
    `}};ze=new WeakMap;H=new WeakMap;N.styles=[p,c`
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
        align-items: flex-end;
        padding: 0 8px calc(8px + env(safe-area-inset-bottom, 0px));
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .wrap {
        width: 100%;
        animation: sheet-up var(--ui-duration-slow) var(--ui-ease-emphasized);
      }
      @keyframes sheet-up {
        from {
          transform: translateY(100%);
        }
      }
      .card {
        overflow: hidden;
        border-radius: 14px;
        background: color-mix(in srgb, var(--ui-color-surface-raised) 94%, transparent);
        backdrop-filter: blur(30px) saturate(180%);
        -webkit-backdrop-filter: blur(30px) saturate(180%);
      }
      @media (prefers-reduced-transparency: reduce) {
        .card {
          background: var(--ui-color-surface-raised);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
      }
      .head {
        padding: 14px 16px 12px;
        text-align: center;
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .title {
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label);
      }
      .message {
        margin-top: 2px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
      .item {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        min-height: 57px;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-primary);
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .item:last-child {
        border-bottom: 0;
      }
      .item:active {
        background: color-mix(in srgb, var(--ui-color-label) 6%, transparent);
      }
      .item.danger {
        color: var(--ui-color-system-red);
      }
      .cancel {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        min-height: 57px;
        margin-top: 8px;
        border-radius: 14px;
        background: var(--ui-color-surface-raised);
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        font-weight: 600;
        color: var(--ui-color-primary);
      }
      .cancel:active {
        background: var(--ui-color-surface-muted);
      }
      @media (prefers-reduced-motion: reduce) {
        .scrim,
        .wrap {
          animation: fade-in var(--ui-duration-fast) linear;
        }
      }
    `];ve([o({type:Boolean,reflect:!0})],N.prototype,"open",2);ve([o()],N.prototype,"title",2);ve([o()],N.prototype,"message",2);ve([o({attribute:!1})],N.prototype,"items",2);ve([o({attribute:"cancel-label"})],N.prototype,"cancelLabel",2);N=ve([d("m-action-sheet")],N);var fi=Object.defineProperty,mi=Object.getOwnPropertyDescriptor,Ct=i=>{throw TypeError(i)},Be=(i,e,t,a)=>{for(var r=a>1?void 0:a?mi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&fi(e,t,r),r},Mt=(i,e,t)=>e.has(i)||Ct("Cannot "+t),Je=(i,e,t)=>(Mt(i,e,"read from private field"),e.get(i)),ut=(i,e,t)=>e.has(i)?Ct("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),ye=(i,e,t,a)=>(Mt(i,e,"write to private field"),e.set(i,t),t),je,G;let ee=class extends u{constructor(){super(...arguments),this.open=!1,this.title="",this.message="",this.actions=[],ut(this,je,null),ut(this,G,!1),this.close=()=>{this.open=!1,this.emit("m-close",{})},this.onKey=e=>{e.key==="Escape"&&(e.preventDefault(),this.close())},this.trapFocus=e=>{if(e.key!=="Tab")return;const t=this.renderRoot.querySelector(".panel");if(!t)return;const a=[...t.querySelectorAll("button:not([disabled])")];if(!a.length)return;const r=this.renderRoot.activeElement,s=a[0],n=a[a.length-1];e.shiftKey&&r===s?(e.preventDefault(),n.focus()):!e.shiftKey&&r===n&&(e.preventDefault(),s.focus())}}act(e){this.emit("m-action",{id:e.id}),this.close()}updated(e){e.has("open")&&(this.open?(ye(this,je,Fe()),Ie(),ye(this,G,!0),document.addEventListener("keydown",this.onKey),requestAnimationFrame(()=>{this.renderRoot.querySelector(".action")?.focus()})):(document.removeEventListener("keydown",this.onKey),Je(this,G)&&(q(),ye(this,G,!1)),Ve(Je(this,je)),ye(this,je,null)))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onKey),Je(this,G)&&(q(),ye(this,G,!1))}render(){const e=this.actions.length?this.actions:[{id:"ok",label:"OK"}];return l`
      <div
        class="scrim"
        part="scrim"
        @pointerdown=${t=>{t.target===t.currentTarget&&this.close()}}
      >
        <div class="panel" role="alertdialog" aria-modal="true" aria-label=${this.title} @keydown=${this.trapFocus}>
          <div class="content">
            <div class="title">${this.title}</div>
            ${this.message?l`<div class="message">${this.message}</div>`:h}
          </div>
          <div class="actions">
            ${e.map((t,a)=>l`<button
                class=${`action ${t.danger?"danger":""} ${a===e.length-1?"strong":""}`}
                type="button"
                @click=${()=>this.act(t)}
              >
                ${t.label}
              </button>`)}
          </div>
        </div>
      </div>
    `}};je=new WeakMap;G=new WeakMap;ee.styles=[p,c`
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
        padding: 24px;
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        width: 270px;
        overflow: hidden;
        border-radius: 14px;
        background: color-mix(in srgb, var(--ui-color-surface-raised) 94%, transparent);
        backdrop-filter: blur(30px) saturate(180%);
        -webkit-backdrop-filter: blur(30px) saturate(180%);
        animation: alert-in var(--ui-duration-base) var(--ui-ease-emphasized);
        text-align: center;
      }
      @media (prefers-reduced-transparency: reduce) {
        .panel {
          background: var(--ui-color-surface-raised);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
      }
      @keyframes alert-in {
        from {
          opacity: 0;
          transform: scale(0.94);
        }
      }
      .content {
        padding: 19px 16px 16px;
      }
      .title {
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-headline);
        color: var(--ui-color-label);
      }
      .message {
        margin-top: 4px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
      .actions {
        display: flex;
        border-top: 1px solid var(--ui-color-separator);
      }
      .action {
        flex: 1;
        height: 44px;
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-primary);
        border-right: 1px solid var(--ui-color-separator);
      }
      .action:last-child {
        border-right: 0;
      }
      .action:active {
        background: color-mix(in srgb, var(--ui-color-label) 6%, transparent);
      }
      .action.danger {
        color: var(--ui-color-system-red);
      }
      .action:focus-visible {
        outline-offset: -2px;
      }
      @media (prefers-reduced-motion: reduce) {
        .scrim,
        .panel {
          animation: fade-in var(--ui-duration-fast) linear;
        }
      }
      .action.strong {
        font-weight: 600;
      }
    `];Be([o({type:Boolean,reflect:!0})],ee.prototype,"open",2);Be([o()],ee.prototype,"title",2);Be([o()],ee.prototype,"message",2);Be([o({attribute:!1})],ee.prototype,"actions",2);ee=Be([d("m-alert")],ee);var yi=Object.defineProperty,xi=Object.getOwnPropertyDescriptor,Ot=i=>{throw TypeError(i)},ot=(i,e,t,a)=>{for(var r=a>1?void 0:a?xi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&yi(e,t,r),r},Dt=(i,e,t)=>e.has(i)||Ot("Cannot "+t),ki=(i,e,t)=>(Dt(i,e,"read from private field"),t?t.call(i):e.get(i)),wi=(i,e,t)=>e.has(i)?Ot("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),$i=(i,e,t,a)=>(Dt(i,e,"write to private field"),e.set(i,t),t),zi=(i,e,t,a)=>({set _(r){$i(i,e,r)},get _(){return ki(i,e,a)}}),tt;let Se=class extends u{constructor(){super(...arguments),this.placement="top",this.items=[],wi(this,tt,1)}push(e,t=2400){const a=zi(this,tt)._++;return this.items=[...this.items,{id:a,message:e}].slice(-3),window.setTimeout(()=>this.dismiss(a),t),a}dismiss(e){this.renderRoot.querySelector(`[data-id="${e}"]`)?.classList.add("leaving"),window.setTimeout(()=>{this.items=this.items.filter(t=>t.id!==e)},160)}render(){return l`${this.items.map(e=>l`<div class="toast" data-id=${e.id} role="status" aria-live="polite">${e.message}</div>`)}`}};tt=new WeakMap;Se.styles=[p,c`
      :host {
        position: fixed;
        top: calc(env(safe-area-inset-top, 0px) + 58px);
        left: 50%;
        transform: translateX(-50%);
        z-index: var(--ui-z-toast);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--ui-space-2);
        pointer-events: none;
        width: max-content;
        max-width: calc(100% - 32px);
      }
      :host([placement='bottom']) {
        top: auto;
        bottom: calc(env(safe-area-inset-bottom, 0px) + 16px);
        flex-direction: column-reverse;
      }
      .toast {
        padding: 10px 16px;
        border-radius: 12px;
        background: rgb(0 0 0 / 0.82);
        color: #ffffff;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        text-align: center;
        box-shadow: var(--ui-shadow-3);
        backdrop-filter: blur(20px) saturate(180%);
        -webkit-backdrop-filter: blur(20px) saturate(180%);
        animation: toast-in var(--ui-duration-base) var(--ui-ease-emphasized);
        pointer-events: auto;
      }
      :host([placement='bottom']) .toast {
        animation-name: toast-up;
      }
      .toast.leaving {
        animation: toast-out var(--ui-duration-fast) var(--ui-ease-standard) forwards;
      }
      :host([placement='bottom']) .toast.leaving {
        animation-name: toast-down;
      }
      @keyframes toast-in {
        from {
          opacity: 0;
          transform: translateY(-8px) scale(0.96);
        }
      }
      @keyframes toast-up {
        from {
          opacity: 0;
          transform: translateY(8px) scale(0.96);
        }
      }
      @keyframes toast-out {
        to {
          opacity: 0;
          transform: translateY(-6px);
        }
      }
      @keyframes toast-down {
        to {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .toast,
        .toast.leaving {
          animation: fade-in var(--ui-duration-fast) linear forwards;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
          }
        }
      }
    `];ot([o({reflect:!0})],Se.prototype,"placement",2);ot([g()],Se.prototype,"items",2);Se=ot([d("m-toast-stack")],Se);var ji=Object.defineProperty,Ci=Object.getOwnPropertyDescriptor,St=i=>{throw TypeError(i)},be=(i,e,t,a)=>{for(var r=a>1?void 0:a?Ci(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&ji(e,t,r),r},Tt=(i,e,t)=>e.has(i)||St("Cannot "+t),B=(i,e,t)=>(Tt(i,e,"read from private field"),e.get(i)),We=(i,e,t)=>e.has(i)?St("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),_=(i,e,t,a)=>(Tt(i,e,"write to private field"),e.set(i,t),t),Ye,Ae,Z,E;let Y=class extends u{constructor(){super(...arguments),this.actions=[],this.disabled=!1,this.offset=0,this.dragging=!1,this.opened=!1,We(this,Ye,0),We(this,Ae,0),We(this,Z,0),We(this,E,!1),this.onClickCapture=e=>{B(this,E)&&(_(this,E,!1),e.stopPropagation(),e.preventDefault())}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.onClickCapture,!0)}disconnectedCallback(){this.removeEventListener("click",this.onClickCapture,!0),super.disconnectedCallback()}get max(){return this.actions.length*72}start(e){this.disabled||(_(this,Ye,e.clientX),_(this,Ae,e.clientY),_(this,Z,this.max),_(this,E,!1),this.dragging=!0)}move(e){if(!this.dragging)return;const t=e.clientX-B(this,Ye),a=e.clientY-B(this,Ae);if(Math.abs(a)>Math.abs(t)&&this.offset===0)return;const r=this.opened?-B(this,Z):0;Math.abs(t)>6&&(_(this,E,!0),e.preventDefault()),this.offset=Math.min(0,Math.max(-B(this,Z),r+t))}end(){if(!this.dragging)return;this.dragging=!1;const e=B(this,Z)*.3;this.opened=this.offset<-e,this.offset=this.opened?-B(this,Z):0,B(this,E)&&window.setTimeout(()=>_(this,E,!1),350)}act(e){this.emit("m-action",{id:e.id}),this.opened=!1,this.offset=0}render(){return l`
      <div class="actions" aria-hidden=${this.opened?"false":"true"}>
        ${this.actions.map(e=>l`<button
            class=${`action ${e.tone==="neutral"?"neutral":""}`}
            type="button"
            tabindex=${this.opened?"0":"-1"}
            @click=${()=>this.act(e)}
          >
            ${e.label}
          </button>`)}
      </div>
      <div
        class=${`surface ${this.dragging?"dragging":""}`}
        style=${`--swipe:${this.offset}px`}
        @pointerdown=${this.start}
        @pointermove=${this.move}
        @pointerup=${this.end}
        @pointercancel=${this.end}
      >
        <slot></slot>
      </div>
    `}};Ye=new WeakMap;Ae=new WeakMap;Z=new WeakMap;E=new WeakMap;Y.styles=[p,c`
      :host {
        display: block;
        position: relative;
        overflow: hidden;
        background: var(--ui-color-surface);
      }
      .actions {
        position: absolute;
        inset: 0 0 0 auto;
        display: flex;
      }
      .action {
        width: 72px;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: #ffffff;
        background: var(--ui-color-system-red);
      }
      .action.neutral {
        background: var(--ui-color-label-2);
      }
      .action:active {
        filter: brightness(0.92);
      }
      .surface {
        position: relative;
        z-index: 1;
        transform: translateX(var(--swipe, 0px));
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
        touch-action: pan-y;
        background: var(--ui-color-surface);
      }
      .surface.dragging {
        transition: none;
      }
    `];be([o({attribute:!1})],Y.prototype,"actions",2);be([o({type:Boolean})],Y.prototype,"disabled",2);be([g()],Y.prototype,"offset",2);be([g()],Y.prototype,"dragging",2);be([g()],Y.prototype,"opened",2);Y=be([d("m-swipe-action")],Y);var Mi=Object.defineProperty,Oi=Object.getOwnPropertyDescriptor,Ee=(i,e,t,a)=>{for(var r=a>1?void 0:a?Oi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Mi(e,t,r),r};let te=class extends u{constructor(){super(...arguments),this.name="",this.src="",this.size=44,this.status=""}initials(){const e=this.name.trim().split(/\s+/).filter(Boolean);return e.length?e.length===1?[...e[0]].slice(0,2).join("").toUpperCase():`${[...e[0]][0]}${[...e[e.length-1]][0]}`.toUpperCase():"?"}render(){return l`<span
      class="avatar"
      role="img"
      aria-label=${this.name||"Avatar"}
      style=${`--avatar-size:${this.size}px`}
    >
      ${this.src?l`<img src=${this.src} alt="" />`:this.initials()}
      ${this.status?l`<span class="status" aria-hidden="true"></span>`:h}
    </span>`}};te.styles=[p,c`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .avatar {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--avatar-size, 44px);
        height: var(--avatar-size, 44px);
        border-radius: 50%;
        background: color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
        color: color-mix(in srgb, var(--ui-color-primary) 55%, var(--ui-color-text));
        font-size: calc(var(--avatar-size, 44px) * 0.34);
        font-weight: 600;
        flex: none;
        user-select: none;
      }
      img {
        width: 100%;
        height: 100%;
        border-radius: inherit;
        object-fit: cover;
      }
      .status {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        border: 2px solid var(--ui-color-surface);
        background: var(--ui-color-success);
      }
    `];Ee([o()],te.prototype,"name",2);Ee([o()],te.prototype,"src",2);Ee([o({type:Number})],te.prototype,"size",2);Ee([o()],te.prototype,"status",2);te=Ee([d("m-avatar")],te);var Di=Object.defineProperty,Si=Object.getOwnPropertyDescriptor,st=(i,e,t,a)=>{for(var r=a>1?void 0:a?Si(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Di(e,t,r),r};let Te=class extends u{constructor(){super(...arguments),this.tone="danger",this.variant="text"}render(){return l`<span class="badge" part="badge"><slot></slot></span>`}};Te.styles=[p,c`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-system-red);
        color: var(--ui-color-danger-on);
        font-size: var(--ui-text-caption-2);
        line-height: var(--ui-leading-caption-2);
        letter-spacing: var(--ui-tracking-caption-2);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      :host([tone='info']) .badge {
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      :host([tone='neutral']) .badge {
        background: color-mix(in srgb, var(--ui-color-label) 10%, transparent);
        color: var(--ui-color-label-2);
      }
      :host([tone='success']) .badge {
        background: var(--ui-color-success);
        color: var(--ui-color-success-on);
      }
      :host([variant='dot']) .badge {
        width: 8px;
        min-width: 8px;
        height: 8px;
        padding: 0;
        font-size: 0;
      }
    `];st([o({reflect:!0})],Te.prototype,"tone",2);st([o({reflect:!0})],Te.prototype,"variant",2);Te=st([d("m-badge")],Te);var Ti=Object.defineProperty,Pi=Object.getOwnPropertyDescriptor,A=(i,e,t,a)=>{for(var r=a>1?void 0:a?Pi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Ti(e,t,r),r};let $=class extends u{constructor(){super(...arguments),this.value=0,this.max=100,this.variant="line",this.tone="accent",this.label="",this.showValue=!1,this.size=64}get percent(){return this.max>0?Math.min(100,Math.max(0,this.value/this.max*100)):0}render(){const e=this.percent;if(this.variant==="ring"){const t=2*Math.PI*24;return l`
        <div class=${`ring ${this.tone}`} part="progress">
          <div class="ring-wrap" style=${`width:${this.size}px;height:${this.size}px`}>
            <svg width=${this.size} height=${this.size} viewBox="0 0 60 60" role="progressbar" aria-valuemin="0" aria-valuemax=${this.max} aria-valuenow=${this.value}>
              <defs>
                <linearGradient id="m-progress-ring" x1="8" y1="8" x2="52" y2="52" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="var(--ui-palette-indigo-500)"></stop>
                  <stop offset="52%" stop-color="var(--ui-palette-violet-500)"></stop>
                  <stop offset="100%" stop-color="var(--ui-palette-pink-500)"></stop>
                </linearGradient>
              </defs>
              <circle class="ring-track" cx="30" cy="30" r=${24} fill="none" stroke-width="5"></circle>
              <circle class="ring-bar" cx="30" cy="30" r=${24} fill="none" stroke-width="5" stroke-dasharray=${t} stroke-dashoffset=${t-e/100*t}></circle>
            </svg>
            ${this.showValue?l`<span class="ring-label">${Math.round(e)}%</span>`:""}
          </div>
          ${this.label?l`<div class="copy"><strong>${this.label}</strong><span>${Math.round(e)}%</span></div>`:""}
        </div>
      `}return l`
      <div class=${this.tone} part="progress">
        ${this.label||this.showValue?l`<div class="head"><span>${this.label}</span>${this.showValue?l`<span class="value">${Math.round(e)}%</span>`:""}</div>`:""}
        <div class="track" role="progressbar" aria-valuemin="0" aria-valuemax=${this.max} aria-valuenow=${this.value} aria-label=${this.label||"Progress"}>
          <div class="bar" style=${`width:${e}%`}></div>
        </div>
      </div>
    `}};$.styles=[p,c`
      :host {
        display: block;
      }
      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
        margin-bottom: 8px;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: var(--ui-color-label-2);
      }
      .value {
        color: var(--ui-color-label);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }
      .track {
        height: 8px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-label) 8%, transparent);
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
        background: var(--ui-color-system-red);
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
        stroke: color-mix(in srgb, var(--ui-color-label) 9%, transparent);
      }
      .ring-bar {
        stroke: var(--ui-color-primary);
        stroke-linecap: round;
      }
      .accent .ring-bar {
        stroke: url(#m-progress-ring);
      }
      .success .ring-bar {
        stroke: var(--ui-color-success);
      }
      .warning .ring-bar {
        stroke: var(--ui-color-warning);
      }
      .danger .ring-bar {
        stroke: var(--ui-color-system-red);
      }
      .ring-label {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .copy strong {
        display: block;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        font-weight: 500;
      }
      .copy span {
        display: block;
        margin-top: 2px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
    `];A([o({type:Number})],$.prototype,"value",2);A([o({type:Number})],$.prototype,"max",2);A([o({reflect:!0})],$.prototype,"variant",2);A([o({reflect:!0})],$.prototype,"tone",2);A([o()],$.prototype,"label",2);A([o({type:Boolean,reflect:!0,attribute:"show-value"})],$.prototype,"showValue",2);A([o({type:Number})],$.prototype,"size",2);$=A([d("m-progress")],$);var Bi=Object.defineProperty,Ei=Object.getOwnPropertyDescriptor,re=(i,e,t,a)=>{for(var r=a>1?void 0:a?Ei(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Bi(e,t,r),r};let O=class extends u{constructor(){super(...arguments),this.variant="text",this.width="100%",this.height="",this.lines=1,this.size=44,this.animated=!0}render(){if(this.variant==="text"&&this.lines>1)return l`<div class="lines" aria-hidden="true">
        ${Array.from({length:this.lines}).map((a,r)=>l`<span
            class=${`base text ${this.animated?"animated":""}`}
            style=${`width:${r===this.lines-1?"58%":"100%"};height:${this.height||"13px"}`}
          ></span>`)}
      </div>`;const e=this.height||(this.variant==="text"?"13px":"96px"),t=this.variant==="circle"?`width:${this.size}px;height:${this.size}px`:`width:${this.width};height:${e}`;return l`<span class=${`base ${this.variant} ${this.animated?"animated":""}`} style=${t} aria-hidden="true"></span>`}};O.styles=[p,c`
      :host {
        display: block;
      }
      .base {
        position: relative;
        overflow: hidden;
        background: color-mix(in srgb, var(--ui-color-label) 7%, transparent);
      }
      .base.animated::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
          90deg,
          transparent 0%,
          color-mix(in srgb, var(--ui-color-label) 8%, transparent) 46%,
          color-mix(in srgb, var(--ui-color-label) 11%, transparent) 50%,
          color-mix(in srgb, var(--ui-color-label) 8%, transparent) 54%,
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
        border-radius: 6px;
      }
      .rect {
        border-radius: var(--ui-radius-lg);
      }
      .circle {
        border-radius: 50%;
      }
      .lines {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      @media (prefers-reduced-motion: reduce) {
        .base.animated::after {
          animation: none;
          opacity: 0;
        }
      }
    `];re([o({reflect:!0})],O.prototype,"variant",2);re([o()],O.prototype,"width",2);re([o()],O.prototype,"height",2);re([o({type:Number})],O.prototype,"lines",2);re([o({type:Number})],O.prototype,"size",2);re([o({type:Boolean,reflect:!0})],O.prototype,"animated",2);O=re([d("m-skeleton")],O);var qi=Object.defineProperty,Li=Object.getOwnPropertyDescriptor,He=(i,e,t,a)=>{for(var r=a>1?void 0:a?Li(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&qi(e,t,r),r};const ht={inbox:'<path d="M4 13.5 6.2 5.8A2 2 0 0 1 8.1 4.5h7.8a2 2 0 0 1 1.9 1.3L20 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"></path><path d="M4 13.5h4l1.4 2h5.2l1.4-2h4"></path>',search:'<circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path><path d="M8.5 11h5"></path>',chart:'<path d="M4 19.5h16"></path><path d="M7 16V10M12 16V5.5M17 16v-4"></path>'};let le=class extends u{constructor(){super(...arguments),this.title="Nothing here yet",this.description="",this.icon="inbox"}render(){return l`
      <div class="inner" part="empty" role="status">
        <span class="art" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
            ${it(ht[this.icon]??ht.inbox)}
          </svg>
        </span>
        <div class="title">${this.title}</div>
        ${this.description?l`<p class="description">${this.description}</p>`:""}
        <div class="actions"><slot></slot></div>
      </div>
    `}};le.styles=[p,c`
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
        max-width: 300px;
      }
      .art {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 72px;
        height: 72px;
        margin-bottom: var(--ui-space-4);
        border-radius: 22px;
        border: 1px solid var(--ui-color-separator);
        background: color-mix(in srgb, var(--ui-color-label) 2.5%, var(--ui-color-surface));
        color: var(--ui-color-label-2);
      }
      .title {
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        font-weight: 600;
      }
      .description {
        margin: 6px 0 0;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: var(--ui-color-label-2);
      }
      .actions {
        margin-top: var(--ui-space-4);
        width: 100%;
      }
    `];He([o()],le.prototype,"title",2);He([o()],le.prototype,"description",2);He([o()],le.prototype,"icon",2);le=He([d("m-empty")],le);var Ri=Object.defineProperty,Wi=Object.getOwnPropertyDescriptor,D=(i,e,t,a)=>{for(var r=a>1?void 0:a?Wi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Ri(e,t,r),r};let y=class extends u{constructor(){super(...arguments),this.value=50,this.min=0,this.max=100,this.step=1,this.disabled=!1,this.label="",this.showValue=!1,this.unit="%"}percent(){return this.max===this.min?0:(this.value-this.min)/(this.max-this.min)*100}render(){return l`
      <div style=${`--m-slider-pct:${this.percent()}%`} part="slider">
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
            @input=${e=>{this.value=Number(e.target.value),this.emit("m-input",{value:this.value}),this.emit("m-change",{value:this.value})}}
          />
        </div>
      </div>
    `}};y.styles=[p,c`
      :host {
        display: block;
        --m-slider-pct: 0%;
      }
      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
        margin-bottom: 4px;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
      }
      .value {
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        font-variant-numeric: tabular-nums;
      }
      .wrap {
        display: flex;
        align-items: center;
        min-height: 44px;
      }
      input {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 44px;
        margin: 0;
        background: transparent;
      }
      input:disabled {
        opacity: 0.45;
      }
      input::-webkit-slider-runnable-track {
        height: 6px;
        border-radius: var(--ui-radius-full);
        background: linear-gradient(
          to right,
          var(--ui-color-primary) 0%,
          var(--ui-color-primary) var(--m-slider-pct),
          color-mix(in srgb, var(--ui-color-label) 10%, transparent) var(--m-slider-pct),
          color-mix(in srgb, var(--ui-color-label) 10%, transparent) 100%
        );
      }
      input::-moz-range-track {
        height: 6px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-label) 10%, transparent);
      }
      input::-moz-range-progress {
        height: 6px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-primary);
      }
      input::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 26px;
        height: 26px;
        margin-top: -10px;
        border-radius: 50%;
        background: var(--ui-color-surface);
        border: 0.5px solid var(--ui-color-border-strong);
        box-shadow: 0 1px 4px rgb(0 0 0 / 0.16);
        transition: transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      input::-moz-range-thumb {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: var(--ui-color-surface);
        border: 0.5px solid var(--ui-color-border-strong);
        box-shadow: 0 1px 4px rgb(0 0 0 / 0.16);
      }
      input:active::-webkit-slider-thumb {
        transform: scale(0.94);
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input:focus-visible::-webkit-slider-thumb {
        box-shadow:
          0 0 0 2px var(--ui-color-primary),
          0 0 0 6px var(--ui-color-focus-ring);
      }
    `];D([o({type:Number})],y.prototype,"value",2);D([o({type:Number})],y.prototype,"min",2);D([o({type:Number})],y.prototype,"max",2);D([o({type:Number})],y.prototype,"step",2);D([o({type:Boolean,reflect:!0})],y.prototype,"disabled",2);D([o()],y.prototype,"label",2);D([o({type:Boolean,reflect:!0,attribute:"show-value"})],y.prototype,"showValue",2);D([o()],y.prototype,"unit",2);y=D([d("m-slider")],y);var Ki=Object.defineProperty,Ni=Object.getOwnPropertyDescriptor,Pt=i=>{throw TypeError(i)},C=(i,e,t,a)=>{for(var r=a>1?void 0:a?Ni(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Ki(e,t,r),r},Bt=(i,e,t)=>e.has(i)||Pt("Cannot "+t),Yi=(i,e,t)=>(Bt(i,e,"read from private field"),e.get(i)),Ai=(i,e,t)=>e.has(i)?Pt("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),gt=(i,e,t,a)=>(Bt(i,e,"write to private field"),e.set(i,t),t),Ce;const xe=i=>{const e=i.getFullYear(),t=String(i.getMonth()+1).padStart(2,"0"),a=String(i.getDate()).padStart(2,"0");return`${e}-${t}-${a}`},vt=i=>{const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(i);return e?new Date(Number(e[1]),Number(e[2])-1,Number(e[3])):null};let f=class extends u{constructor(){super(...arguments),this.open=!1,this.value="",this.label="",this.placeholder="Select date",this.min="",this.max="",this.disabled=!1,this.locale="en-US",this.view=new Date,Ai(this,Ce,null),this.onDocKey=e=>{this.open&&e.key==="Escape"&&(e.preventDefault(),this.close())}}updated(e){if(e.has("open"))if(this.open){const t=vt(this.value)??new Date;this.view=new Date(t.getFullYear(),t.getMonth(),1),gt(this,Ce,document.activeElement),document.addEventListener("keydown",this.onDocKey),requestAnimationFrame(()=>{this.renderRoot.querySelector(".close")?.focus()})}else document.removeEventListener("keydown",this.onDocKey),Yi(this,Ce)?.focus?.(),gt(this,Ce,null)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onDocKey)}close(){this.open&&(this.open=!1,this.emit("m-close",{}))}choose(e){this.isDisabled(e)||(this.value=xe(e),this.emit("m-change",{value:this.value,date:e}),this.close())}isDisabled(e){const t=xe(e);return!!(this.min&&t<this.min||this.max&&t>this.max)}cells(){const e=new Date(this.view.getFullYear(),this.view.getMonth(),1),t=new Date(e.getFullYear(),e.getMonth(),1-e.getDay());return Array.from({length:42}).map((a,r)=>new Date(t.getFullYear(),t.getMonth(),t.getDate()+r))}display(){const e=vt(this.value);return e?new Intl.DateTimeFormat(this.locale,{year:"numeric",month:"short",day:"numeric"}).format(e):this.placeholder}render(){const e=new Date,t=new Intl.DateTimeFormat(this.locale,{month:"long",year:"numeric"}).format(this.view),a=Array.from({length:7}).map((r,s)=>new Intl.DateTimeFormat(this.locale,{weekday:"narrow"}).format(new Date(2024,0,7+s)));return l`
      <button
        class="row"
        type="button"
        ?disabled=${this.disabled}
        aria-haspopup="dialog"
        aria-expanded=${this.open?"true":"false"}
        @click=${()=>{this.disabled||(this.open=!0,this.emit("m-open-change",{open:!0}))}}
      >
        <span class="body">
          ${this.label?l`<span class="label">${this.label}</span>`:""}
          <span class=${`value ${this.value?"set":""}`}>${this.display()}</span>
        </span>
        <svg class="chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m9 5 7 7-7 7"></path></svg>
      </button>
      <div class="scrim" @click=${r=>{r.target===r.currentTarget&&this.close()}}>
        <div class="panel" role="dialog" aria-modal="true" aria-label=${this.label||"Choose date"}>
          <span class="grabber" aria-hidden="true"></span>
          <div class="head">
            <span class="title">${this.label||"Choose date"}</span>
            <button class="close" type="button" aria-label="Close" @click=${this.close}>
              <span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>
              </span>
            </button>
          </div>
          <div class="month">
            <span>${t}</span>
            <span class="nav">
              <button type="button" aria-label="Previous month" @click=${()=>this.view=new Date(this.view.getFullYear(),this.view.getMonth()-1,1)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m14.5 6-6 6 6 6"></path></svg>
              </button>
              <button type="button" aria-label="Next month" @click=${()=>this.view=new Date(this.view.getFullYear(),this.view.getMonth()+1,1)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m9.5 6 6 6-6 6"></path></svg>
              </button>
            </span>
          </div>
          <div class="weekdays" aria-hidden="true">${a.map(r=>l`<span>${r}</span>`)}</div>
          <div class="grid">
            ${this.cells().map(r=>{const s=xe(r),n=r.getMonth()!==this.view.getMonth();return l`<button
                class="day"
                type="button"
                data-date=${s}
                data-outside=${n?"true":"false"}
                data-today=${xe(r)===xe(e)?"true":"false"}
                aria-selected=${s===this.value?"true":"false"}
                ?disabled=${this.isDisabled(r)}
                @click=${()=>this.choose(r)}
              >
                ${r.getDate()}
              </button>`})}
          </div>
          <div class="foot">
            <button type="button" @click=${()=>this.view=new Date(e.getFullYear(),e.getMonth(),1)}>${this.locale.startsWith("zh")?"今天":"Today"}</button>
            <button class="primary" type="button" @click=${()=>this.choose(e)}>${this.locale.startsWith("zh")?"选择今天":"Select today"}</button>
          </div>
        </div>
      </div>
    `}};Ce=new WeakMap;f.styles=[p,c`
      :host {
        display: block;
      }
      .row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 44px;
        padding: 0 16px;
        background: var(--ui-color-grouped-surface);
        text-align: left;
        color: var(--ui-color-label);
      }
      .row::after {
        content: '';
        position: absolute;
        left: 16px;
        right: 0;
        bottom: 0;
        height: 1px;
        background: var(--ui-color-separator);
      }
      :host(:last-child) .row::after {
        display: none;
      }
      .row:disabled {
        opacity: 0.4;
      }
      .body {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex: 1;
        min-width: 0;
      }
      .label {
        display: block;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        font-weight: 400;
      }
      .value {
        display: block;
        overflow: hidden;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label-3);
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value.set {
        color: var(--ui-color-label-2);
      }
      .chevron {
        flex: none;
        color: var(--ui-color-label-3);
      }
      .scrim {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        display: flex;
        align-items: flex-end;
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-popover) var(--ui-ease-standard);
      }
      :host(:not([open])) .scrim {
        display: none;
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        width: 100%;
        padding: 8px 16px calc(16px + env(safe-area-inset-bottom, 0px));
        border-radius: 12px 12px 0 0;
        background: var(--ui-color-surface-raised);
        animation: panel-up var(--ui-duration-slow) var(--ui-ease-emphasized);
      }
      @keyframes panel-up {
        from {
          transform: translateY(100%);
        }
      }
      .grabber {
        display: block;
        width: 36px;
        height: 5px;
        margin: 0 auto 10px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-grabber);
      }
      .head {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 44px;
      }
      .title {
        flex: 1;
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-headline);
        color: var(--ui-color-label);
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: -6px -6px -6px 0;
        flex: none;
        color: var(--ui-color-label-2);
      }
      .close > span {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: var(--ui-color-fill-3);
      }
      .month {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        min-height: 44px;
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        letter-spacing: var(--ui-tracking-headline);
        font-weight: 600;
        color: var(--ui-color-label);
      }
      .nav {
        display: inline-flex;
        gap: 4px;
      }
      .nav button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        color: var(--ui-color-primary);
      }
      .nav button:active {
        background: var(--ui-color-fill-3);
      }
      .weekdays,
      .grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0;
      }
      .weekdays span {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 28px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        font-weight: 500;
        letter-spacing: var(--ui-tracking-footnote);
        text-transform: uppercase;
        color: var(--ui-color-label-2);
      }
      .day {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: 0 auto;
        border-radius: var(--ui-radius-full);
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-label);
      }
      .day:active:not(:disabled) {
        background: var(--ui-color-fill-3);
      }
      .day[data-outside='true'] {
        opacity: 0.35;
      }
      .day[data-today='true']::after {
        content: '';
        position: absolute;
        bottom: 6px;
        left: 50%;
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
        opacity: 0.25;
      }
      .foot {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      .foot button {
        flex: 1;
        height: 44px;
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-fill-3);
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        font-weight: 500;
        color: var(--ui-color-label);
      }
      .foot button.primary {
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      @media (prefers-reduced-motion: reduce) {
        .scrim,
        .panel {
          animation: fade-in var(--ui-duration-fast) linear;
        }
      }
    `];C([o({type:Boolean,reflect:!0})],f.prototype,"open",2);C([o()],f.prototype,"value",2);C([o()],f.prototype,"label",2);C([o()],f.prototype,"placeholder",2);C([o()],f.prototype,"min",2);C([o()],f.prototype,"max",2);C([o({type:Boolean,reflect:!0})],f.prototype,"disabled",2);C([o()],f.prototype,"locale",2);C([g()],f.prototype,"view",2);f=C([d("m-date-picker")],f);var Ii=Object.defineProperty,Fi=Object.getOwnPropertyDescriptor,Et=i=>{throw TypeError(i)},M=(i,e,t,a)=>{for(var r=a>1?void 0:a?Fi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Ii(e,t,r),r},qt=(i,e,t)=>e.has(i)||Et("Cannot "+t),Qe=(i,e,t)=>(qt(i,e,"read from private field"),e.get(i)),bt=(i,e,t)=>e.has(i)?Et("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),ke=(i,e,t,a)=>(qt(i,e,"write to private field"),e.set(i,t),t),Me,J;let m=class extends u{constructor(){super(...arguments),this.open=!1,this.title="Select",this.confirmText="Done",this.cancelText="Cancel",this.columns=[],this.value=[],this.disabled=!1,this.closeOnConfirm=!0,this.pending=[],bt(this,Me,null),bt(this,J,!1),this.trapFocus=e=>{if(e.key!=="Tab")return;const t=this.renderRoot.querySelector(".sheet");if(!t)return;const a=[...t.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(qe=>qe.getClientRects().length>0);if(!a.length){e.preventDefault();return}const r=this.renderRoot.activeElement,s=a[0],n=a[a.length-1];e.shiftKey&&(r===s||!r||!t.contains(r))?(e.preventDefault(),n.focus()):!e.shiftKey&&(r===n||!r||!t.contains(r))&&(e.preventDefault(),s.focus())},this.onKey=e=>{if(e.key==="Escape"){e.preventDefault(),this.close();return}this.trapFocus(e)}}willUpdate(e){(e.has("value")||e.has("open"))&&this.open&&(this.pending=[...this.value])}choose(e,t){if(this.disabled)return;const a=[...this.pending];for(;a.length<=e;)a.push("");a[e]=t.value,this.pending=a,this.emit("d-change",{value:a,column:e,option:t.value})}confirm(){this.disabled||(this.value=[...this.pending],this.emit("d-confirm",{value:this.value}),this.closeOnConfirm&&this.close(!1))}close(e=!0){this.open=!1,e&&this.emit("d-cancel",{value:this.value})}updated(e){e.has("open")&&(this.open?(ke(this,Me,Fe()),Ie(),ke(this,J,!0),window.addEventListener("keydown",this.onKey),requestAnimationFrame(()=>this.renderRoot.querySelector(".confirm")?.focus())):(window.removeEventListener("keydown",this.onKey),Qe(this,J)&&(q(),ke(this,J,!1)),Ve(Qe(this,Me)),ke(this,Me,null)))}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),Qe(this,J)&&(q(),ke(this,J,!1))}render(){return this.open?l`
      <div class="overlay" @click=${e=>e.target===e.currentTarget&&this.close()}>
        <div class="sheet" role="dialog" aria-modal="true" aria-label=${this.title}>
          <header class="head">
            <button type="button" class="cancel" @click=${this.close}>${this.cancelText}</button>
            <h2>${this.title}</h2>
            <button type="button" class="confirm" ?disabled=${this.disabled} @click=${this.confirm}>
              ${this.confirmText}
            </button>
          </header>
          <div class="body">
            ${this.columns.length===0?l`<div class="empty">No options</div>`:this.columns.map((e,t)=>{const a=this.pending[t]??this.value[t]??"";return l`
                    <div class="column" role="listbox" aria-label=${e.label??`${this.title} ${t+1}`}>
                      ${e.label?l`<span class="column-label">${e.label}</span>`:h}
                      <div class="wheel">
                        ${e.options.map(r=>l`
                            <button
                              type="button"
                              class="option"
                              role="option"
                              aria-selected=${a===r.value}
                              ?disabled=${this.disabled}
                              @click=${()=>this.choose(t,r)}
                            >
                              ${r.label}
                            </button>
                          `)}
                      </div>
                    </div>
                  `})}
          </div>
        </div>
      </div>
    `:h}};Me=new WeakMap;J=new WeakMap;m.styles=[p,Kt,c`
      :host {
        display: contents;
      }
      .overlay {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      .sheet {
        width: 100%;
        max-width: 480px;
        max-height: 76vh;
        display: flex;
        flex-direction: column;
        border-radius: var(--ui-radius-overlay) var(--ui-radius-overlay) 0 0;
        background: var(--ui-color-grouped-surface);
        box-shadow: var(--ui-shadow-overlay);
        padding-bottom: env(safe-area-inset-bottom, 0);
        animation: rise var(--ui-duration-slow) var(--ui-ease-emphasized);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      @keyframes rise {
        from {
          transform: translateY(24px);
          opacity: 0.4;
        }
      }
      .head {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        min-height: 52px;
        padding: 0 8px;
        border-bottom: 0.5px solid var(--ui-color-separator);
      }
      .head button {
        min-height: 44px;
        padding: 0 8px;
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-primary);
      }
      .head button:active {
        opacity: 0.55;
      }
      .head .cancel {
        justify-self: start;
      }
      .head .confirm {
        justify-self: end;
        font-weight: 600;
      }
      .head .confirm:disabled {
        color: var(--ui-color-label-3);
      }
      .head h2 {
        margin: 0;
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        font-weight: 600;
        color: var(--ui-color-label);
      }
      .body {
        display: flex;
        gap: 1px;
        overflow: hidden;
        padding: 8px 12px calc(8px + env(safe-area-inset-bottom, 0px));
        background: var(--ui-color-grouped-surface);
      }
      .column {
        position: relative;
        flex: 1;
        min-width: 0;
      }
      .column-label {
        display: block;
        padding: 6px 0;
        text-align: center;
        font-size: var(--ui-text-caption-1);
        color: var(--ui-color-label-3);
      }
      .wheel {
        max-height: 220px;
        overflow-y: auto;
        scrollbar-width: none;
        scroll-snap-type: y mandatory;
        -webkit-overflow-scrolling: touch;
      }
      .wheel::-webkit-scrollbar {
        display: none;
      }
      .option {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        min-height: 44px;
        padding: 0 8px;
        border-radius: 10px;
        font-size: var(--ui-text-body);
        color: var(--ui-color-label);
        scroll-snap-align: center;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .option:active {
        background: var(--ui-color-fill-2);
      }
      .option[aria-selected='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 10%, transparent);
        color: var(--ui-color-primary);
        font-weight: 600;
      }
      .empty {
        padding: var(--ui-space-6);
        text-align: center;
        color: var(--ui-color-label-3);
        font-size: var(--ui-text-footnote);
      }
      @media (prefers-reduced-motion: reduce) {
        .overlay,
        .sheet {
          animation: none;
        }
      }
    `];M([o({type:Boolean,reflect:!0})],m.prototype,"open",2);M([o({type:String})],m.prototype,"title",2);M([o({type:String,attribute:"confirm-text"})],m.prototype,"confirmText",2);M([o({type:String,attribute:"cancel-text"})],m.prototype,"cancelText",2);M([o({attribute:!1})],m.prototype,"columns",2);M([o({attribute:!1})],m.prototype,"value",2);M([o({type:Boolean,reflect:!0})],m.prototype,"disabled",2);M([o({type:Boolean,attribute:"close-on-confirm"})],m.prototype,"closeOnConfirm",2);M([g()],m.prototype,"pending",2);m=M([d("m-picker")],m);var Vi=Object.defineProperty,_i=Object.getOwnPropertyDescriptor,S=(i,e,t,a)=>{for(var r=a>1?void 0:a?_i(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Vi(e,t,r),r};let x=class extends u{constructor(){super(...arguments),this.disabled=!1,this.threshold=56,this.pullText="Pull to refresh",this.releaseText="Release to refresh",this.loadingText="Refreshing…",this.distance=0,this.refreshing=!1,this.dragging=!1,this.startY=0,this.tracking=!1,this.onTouchStart=e=>{this.disabled||this.refreshing||e.touches.length!==1||(this.viewport?.scrollTop??0)>0||(this.startY=e.touches[0].clientY,this.tracking=!0)},this.onTouchMove=e=>{if(!this.tracking)return;const t=e.touches[0].clientY-this.startY;if(t<=0){this.tracking=!1,this.dragging=!1,this.distance=0;return}t>8&&e.preventDefault(),this.dragging=!0;const a=Math.min(96,t*.55);this.distance=a},this.onTouchEnd=()=>{this.tracking&&(this.tracking=!1,this.dragging=!1,this.distance>=this.threshold?this.refresh():this.distance=0)}}get viewport(){return this.renderRoot.querySelector(".viewport")}refresh(){this.disabled||this.refreshing||(this.refreshing=!0,this.distance=this.threshold,this.emit("d-refresh",{}))}finish(){this.refreshing=!1,this.distance=0}disconnectedCallback(){super.disconnectedCallback(),this.tracking=!1}render(){const e=this.distance>=this.threshold,t=this.refreshing?this.loadingText:e?this.releaseText:this.pullText;return l`
      <div
        class="indicator"
        ?data-pulling=${this.dragging}
        style=${this.refreshing?"transform:translateY(0)":""}
        aria-live="polite"
      >
        ${this.refreshing?l`<span class="spinner" data-spin aria-hidden="true"></span>`:l`
              <span
                class="arrow"
                style=${`transform:rotate(${e?180:0}deg);opacity:${Math.min(1,this.distance/24)}`}
                aria-hidden="true"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg>
              </span>
            `}
        <span>${t}</span>
      </div>
      <div
        class="viewport"
        @touchstart=${this.onTouchStart}
        @touchmove=${this.onTouchMove}
        @touchend=${this.onTouchEnd}
        @touchcancel=${this.onTouchEnd}
      >
        <div
          class="content"
          ?data-dragging=${this.dragging}
          style=${`--pull:${this.refreshing?this.threshold:this.distance}px`}
        >
          <slot></slot>
        </div>
      </div>
    `}};x.styles=[p,c`
      :host {
        display: block;
        position: relative;
        overflow: hidden;
      }
      .indicator {
        position: absolute;
        inset: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 52px;
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-footnote);
        pointer-events: none;
        transform: translateY(-52px);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .indicator[data-pulling] {
        transition: none;
      }
      .spinner {
        display: grid;
        place-items: center;
        width: 20px;
        height: 20px;
        border: 2px solid var(--ui-color-fill-4);
        border-top-color: var(--ui-color-primary);
        border-radius: 50%;
      }
      .spinner[data-spin] {
        animation: spin 0.8s linear infinite;
      }
      .arrow {
        display: grid;
        place-items: center;
        width: 20px;
        height: 20px;
        color: var(--ui-color-primary);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .spinner[data-spin] {
          animation-duration: 1.6s;
        }
      }
      .viewport {
        position: relative;
        overflow-y: auto;
        max-height: var(--m-pull-height, none);
        -webkit-overflow-scrolling: touch;
      }
      .content {
        transform: translateY(var(--pull, 0px));
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
        will-change: transform;
      }
      .content[data-dragging] {
        transition: none;
      }
    `];S([o({type:Boolean,reflect:!0})],x.prototype,"disabled",2);S([o({type:Number})],x.prototype,"threshold",2);S([o({type:String,attribute:"pull-text"})],x.prototype,"pullText",2);S([o({type:String,attribute:"release-text"})],x.prototype,"releaseText",2);S([o({type:String,attribute:"loading-text"})],x.prototype,"loadingText",2);S([g()],x.prototype,"distance",2);S([g()],x.prototype,"refreshing",2);S([g()],x.prototype,"dragging",2);x=S([d("m-pull-refresh")],x);var Ui=Object.defineProperty,Xi=Object.getOwnPropertyDescriptor,I=(i,e,t,a)=>{for(var r=a>1?void 0:a?Xi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Ui(e,t,r),r};const Hi={info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>',success:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8"/></svg>',warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 4.2 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 16.5h.01"/></svg>',error:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/></svg>'};let z=class extends u{constructor(){super(...arguments),this.text="",this.tone="info",this.marquee=!1,this.multiline=!1,this.closable=!1,this.actionText="",this.marqueeDuration="16s"}close(){const e=new CustomEvent("m-close",{bubbles:!0,composed:!0,cancelable:!0}),t=this.dispatchEvent(e);this.dispatchEvent(new CustomEvent("d-close",{bubbles:!0,composed:!0,cancelable:!0})),t&&this.remove()}render(){const e=l`<span class="message">${this.text||l`<slot></slot>`}</span>`;return l`
      <div class="bar" role="alert">
        <span class="icon" aria-hidden="true">${it(Hi[this.tone])}</span>
        ${this.marquee?l`
              <div class="marquee" aria-label=${this.text}>
                <div class="track" style=${`--marquee-duration:${this.marqueeDuration}`}>
                  ${e}${e}
                </div>
              </div>
            `:e}
        ${this.actionText?l`<button type="button" class="action" @click=${()=>this.emit("d-click",{})}>
              ${this.actionText}
            </button>`:h}
        ${this.closable?l`
              <button type="button" class="close" aria-label="Dismiss notice" @click=${this.close}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            `:h}
      </div>
    `}};z.styles=[p,c`
      :host {
        display: block;
      }
      .bar {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 36px;
        padding: 6px 10px;
        border-radius: 10px;
        background: var(--notice-bg, var(--ui-color-info-soft));
        color: var(--notice-fg, var(--ui-color-info));
        font-size: var(--ui-text-footnote);
        line-height: 1.35;
      }
      :host([tone='success']) .bar {
        --notice-bg: var(--ui-color-success-soft);
        --notice-fg: var(--ui-color-success);
      }
      :host([tone='warning']) .bar {
        --notice-bg: var(--ui-color-warning-soft);
        --notice-fg: color-mix(in srgb, var(--ui-color-warning) 72%, var(--ui-color-label));
      }
      :host([tone='error']) .bar {
        --notice-bg: var(--ui-color-danger-soft);
        --notice-fg: var(--ui-color-danger);
      }
      .icon {
        display: flex;
        flex: none;
        width: 16px;
        height: 16px;
      }
      .icon :is(svg) {
        width: 100%;
        height: 100%;
      }
      .message {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      :host([multiline]) .message {
        white-space: normal;
      }
      .track {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .marquee {
        overflow: hidden;
      }
      .marquee .track {
        animation: marquee var(--marquee-duration, 16s) linear infinite;
        padding-right: 48px;
      }
      :host([multiline]) .marquee {
        overflow: visible;
      }
      :host([multiline]) .marquee .track {
        animation: none;
        padding-right: 0;
      }
      @keyframes marquee {
        to {
          transform: translateX(-50%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .marquee .track {
          animation: none;
        }
      }
      .action {
        position: relative;
        flex: none;
        min-height: 28px;
        padding: 0 4px;
        color: currentColor;
        font-size: var(--ui-text-footnote);
        font-weight: 600;
        text-decoration: none;
      }
      .action::after,
      .close::after {
        content: '';
        position: absolute;
        inset: -8px -4px;
      }
      .action:active {
        opacity: 0.55;
      }
      .close {
        position: relative;
        display: grid;
        place-items: center;
        flex: none;
        width: 28px;
        height: 28px;
        margin-right: -4px;
        border-radius: 50%;
        color: currentColor;
        opacity: 0.65;
      }
      .close:hover {
        opacity: 1;
        background: color-mix(in srgb, currentColor 12%, transparent);
      }
      .close:active {
        transform: scale(0.9);
      }
      .close svg {
        width: 12px;
        height: 12px;
      }
    `];I([o({type:String})],z.prototype,"text",2);I([o({type:String,reflect:!0})],z.prototype,"tone",2);I([o({type:Boolean,reflect:!0})],z.prototype,"marquee",2);I([o({type:Boolean,reflect:!0})],z.prototype,"multiline",2);I([o({type:Boolean,reflect:!0})],z.prototype,"closable",2);I([o({type:String,attribute:"action-text"})],z.prototype,"actionText",2);I([o({type:String,attribute:"marquee-duration"})],z.prototype,"marqueeDuration",2);z=I([d("m-notice-bar")],z);var Gi=Object.defineProperty,Zi=Object.getOwnPropertyDescriptor,Ge=(i,e,t,a)=>{for(var r=a>1?void 0:a?Zi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Gi(e,t,r),r};let ce=class extends u{constructor(){super(...arguments),this.groups=[],this.active="",this.bubble="",this.onScroll=()=>{const i=this.renderRoot.querySelector(".scroller");if(!i)return;const e=[...this.renderRoot.querySelectorAll("[data-letter]")];let t=e[0]?.dataset.letter??"";for(const a of e)if(a.offsetTop-i.scrollTop<=30)t=a.dataset.letter??t;else break;t&&(this.active=t)},this.railMove=i=>{const e=this.renderRoot.querySelector(".rail");if(!e)return;const t=e.getBoundingClientRect(),a=Math.min(.999,Math.max(0,(i.clientY-t.top)/t.height)),r=this.groups[Math.floor(a*this.groups.length)];r&&r.letter!==this.bubble&&this.pick(r.letter)},this.railDown=i=>{i.currentTarget.setPointerCapture?.(i.pointerId),this.railMove(i)},this.railUp=()=>{this.bubble=""}}jumpTo(i,e=!0){if(!i)return;const t=this.renderRoot.querySelector(`[data-letter="${CSS.escape(i)}"]`),a=this.renderRoot.querySelector(".scroller");!t||!a||(a.scrollTo({top:t.offsetTop,behavior:e?"smooth":"auto"}),this.active=i,this.emit("d-select",{letter:i}))}connectedCallback(){super.connectedCallback(),this.active=this.groups[0]?.letter??""}pick(i){this.bubble=i,this.jumpTo(i,!1)}render(){return l`
      <div class="wrap">
        <div class="scroller" tabindex="0" role="region" aria-label="Index list" @scroll=${this.onScroll}>
          ${this.groups.map(i=>l`
              <section data-letter=${i.letter} aria-label=${i.letter}>
                <div class="group-head">${i.letter}</div>
                ${i.items.map(e=>l`
                    <div class="row">
                      <strong>${e.label}</strong>
                      ${e.description?l`<small>${e.description}</small>`:h}
                    </div>
                  `)}
              </section>
            `)}
        </div>
        <div
          class="rail"
          role="navigation"
          aria-label="Alphabet index"
          @pointerdown=${this.railDown}
          @pointermove=${i=>{i.buttons===1&&this.railMove(i)}}
          @pointerup=${this.railUp}
          @pointercancel=${this.railUp}
        >
          ${this.groups.map(i=>l`
              <button
                type="button"
                aria-current=${this.active===i.letter?"true":"false"}
                aria-label=${`Jump to ${i.letter}`}
                @click=${()=>this.jumpTo(i.letter)}
              >
                ${i.letter}
              </button>
            `)}
        </div>
        <span class=${`bubble ${this.bubble?"show":""}`} aria-hidden="true">${this.bubble}</span>
      </div>
    `}};ce.styles=[p,c`
      :host {
        display: block;
      }
      .wrap {
        position: relative;
        display: flex;
        height: var(--m-index-height, 380px);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-grouped-surface);
        overflow: hidden;
      }
      .scroller {
        position: relative;
        flex: 1;
        min-width: 0;
        overflow-y: auto;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
      }
      .scroller::-webkit-scrollbar {
        display: none;
      }
      .group-head {
        position: sticky;
        top: 0;
        z-index: 1;
        height: 26px;
        padding: 0 12px;
        display: flex;
        align-items: center;
        background: var(--ui-color-grouped-bg);
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-caption-1);
        font-weight: 600;
        backdrop-filter: blur(12px);
      }
      .row {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1px;
        min-height: 48px;
        padding: 7px 12px;
        border-bottom: 0.5px solid var(--ui-color-separator);
        background: var(--ui-color-grouped-surface);
      }
      .row:last-child {
        border-bottom: 0;
      }
      .row strong {
        font-size: var(--ui-text-body);
        line-height: 1.25;
        font-weight: 400;
        color: var(--ui-color-label);
      }
      .row small {
        font-size: var(--ui-text-caption-1);
        color: var(--ui-color-label-3);
        line-height: 1.25;
      }
      .rail {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        width: 26px;
        padding: 8px 0;
        touch-action: none;
        user-select: none;
      }
      .rail button {
        position: relative;
        display: grid;
        place-items: center;
        width: 22px;
        min-height: 18px;
        padding: 0;
        border-radius: 50%;
        color: var(--ui-color-label-3);
        font-size: 10px;
        font-weight: 600;
        line-height: 1;
        transition: color var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .rail button::after {
        content: '';
        position: absolute;
        inset: -3px -2px;
      }
      .rail button[aria-current='true'] {
        color: var(--ui-color-primary-on);
        background: var(--ui-color-primary);
      }
      .bubble {
        position: absolute;
        right: 34px;
        top: 50%;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        margin-top: -22px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--ui-color-label) 78%, transparent);
        color: var(--ui-color-text-inverse);
        font-size: var(--ui-text-headline);
        font-weight: 600;
        opacity: 0;
        transform: scale(0.9);
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-fast) var(--ui-ease-standard);
        pointer-events: none;
      }
      .bubble.show {
        opacity: 1;
        transform: scale(1);
      }
    `];Ge([o({attribute:!1})],ce.prototype,"groups",2);Ge([g()],ce.prototype,"active",2);Ge([g()],ce.prototype,"bubble",2);ce=Ge([d("m-index-bar")],ce);var Ji=Object.defineProperty,Qi=Object.getOwnPropertyDescriptor,T=(i,e,t,a)=>{for(var r=a>1?void 0:a?Qi(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&Ji(e,t,r),r};let k=class extends u{constructor(){super(...arguments),this.value=1,this.min=0,this.max=99,this.step=1,this.precision=0,this.disabled=!1,this.size="md",this.label="Quantity"}clamp(e){const t=Number.isFinite(e)?e:this.min,a=Math.min(this.max,Math.max(this.min,t));return Number(a.toFixed(Math.max(0,Math.min(10,this.precision))))}commit(e){if(this.disabled)return;const t=this.clamp(e);t!==this.value&&(this.value=t,this.emit("d-change",{value:t}))}format(){return this.value.toFixed(Math.max(0,Math.min(10,this.precision)))}render(){return l`
      <div class="stepper">
        <button
          type="button"
          aria-label="Decrease"
          ?disabled=${this.disabled||this.value<=this.min}
          @click=${()=>this.commit(this.value-this.step)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
        </button>
        <span class="divider" aria-hidden="true"></span>
        <input
          type="text"
          inputmode="decimal"
          role="spinbutton"
          aria-label=${this.label}
          aria-valuemin=${this.min}
          aria-valuemax=${this.max}
          aria-valuenow=${this.value}
          .value=${this.format()}
          ?disabled=${this.disabled}
          @change=${e=>{const t=e.target,a=Number(t.value.replace(/[^\d.-]/g,""));this.commit(a),t.value=this.format()}}
          @keydown=${e=>{e.key==="ArrowUp"?(e.preventDefault(),this.commit(this.value+this.step)):e.key==="ArrowDown"&&(e.preventDefault(),this.commit(this.value-this.step))}}
        />
        <span class="divider" aria-hidden="true"></span>
        <button
          type="button"
          aria-label="Increase"
          ?disabled=${this.disabled||this.value>=this.max}
          @click=${()=>this.commit(this.value+this.step)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14" /><path d="M5 12h14" /></svg>
        </button>
      </div>
    `}};k.styles=[p,c`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .stepper {
        display: inline-flex;
        align-items: center;
        height: 34px;
        border: 1px solid var(--ui-color-border);
        border-radius: 9px;
        background: var(--ui-color-surface);
        transition: border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .stepper:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px var(--ui-color-focus-ring);
      }
      button {
        position: relative;
        display: grid;
        place-items: center;
        width: 44px;
        height: 100%;
        color: var(--ui-color-primary);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button::after {
        content: '';
        position: absolute;
        inset: -5px 0;
      }
      button:first-of-type {
        border-radius: 8px 0 0 8px;
      }
      button:last-of-type {
        border-radius: 0 8px 8px 0;
      }
      button:hover:not(:disabled) {
        background: var(--ui-color-fill-2);
      }
      button:active:not(:disabled) {
        background: var(--ui-color-fill-3);
        transform: scale(0.92);
      }
      button:disabled {
        color: var(--ui-color-label-4);
      }
      button svg {
        width: 14px;
        height: 14px;
      }
      .divider {
        width: 0.5px;
        height: 16px;
        background: var(--ui-color-separator);
      }
      input {
        width: 52px;
        height: 100%;
        border: 0;
        background: transparent;
        text-align: center;
        font-size: var(--ui-text-body);
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-label);
        outline: none;
        -moz-appearance: textfield;
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input::-webkit-outer-spin-button,
      input::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
      input:disabled {
        color: var(--ui-color-label-4);
      }
      :host([size='sm']) .stepper {
        height: 28px;
        border-radius: 7px;
      }
      :host([size='sm']) button {
        width: 36px;
      }
      :host([size='sm']) button::after {
        inset: -8px 0;
      }
      :host([size='sm']) input {
        width: 42px;
        font-size: var(--ui-text-footnote);
      }
      :host([disabled]) .stepper {
        background: var(--ui-color-surface-sunken);
      }
    `];T([o({type:Number})],k.prototype,"value",2);T([o({type:Number})],k.prototype,"min",2);T([o({type:Number})],k.prototype,"max",2);T([o({type:Number})],k.prototype,"step",2);T([o({type:Number})],k.prototype,"precision",2);T([o({type:Boolean,reflect:!0})],k.prototype,"disabled",2);T([o({type:String,reflect:!0})],k.prototype,"size",2);T([o({type:String,attribute:"aria-label"})],k.prototype,"label",2);k=T([d("m-stepper")],k);var er=Object.defineProperty,tr=Object.getOwnPropertyDescriptor,P=(i,e,t,a)=>{for(var r=a>1?void 0:a?tr(e,t):e,s=i.length-1,n;s>=0;s--)(n=i[s])&&(r=(a?n(e,t,r):n(r))||r);return a&&r&&er(e,t,r),r};let de=class extends u{constructor(){super(...arguments),this.columns=4,this.border=!1,this.square=!1}syncSquare(){this.querySelectorAll("m-grid-item").forEach(i=>{i.toggleAttribute("square",this.square)})}updated(i){i.has("square")&&this.syncSquare()}render(){return l`
      <div
        class="grid ${this.border?"border":""}"
        style=${`--columns:${Math.max(1,Math.min(6,this.columns))}`}
      >
        <slot @slotchange=${()=>this.syncSquare()}></slot>
      </div>
    `}};de.styles=[p,c`
      :host {
        display: block;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(var(--columns, 4), minmax(0, 1fr));
        border-radius: var(--ui-radius-card);
        overflow: hidden;
        background: var(--ui-color-grouped-surface);
      }
      .grid.border {
        gap: 0.5px;
        background: var(--ui-color-separator);
      }
    `];P([o({type:Number})],de.prototype,"columns",2);P([o({type:Boolean,reflect:!0})],de.prototype,"border",2);P([o({type:Boolean,reflect:!0})],de.prototype,"square",2);de=P([d("m-grid")],de);let ie=class extends u{constructor(){super(...arguments),this.label="",this.badge="",this.disabled=!1,this.square=!1}render(){return l`
      <div class="wrap">
        <button
          type="button"
          class="cell"
          ?disabled=${this.disabled}
          @click=${()=>!this.disabled&&this.emit("d-click",{label:this.label})}
        >
          <span class="icon" aria-hidden="true"><slot name="icon"></slot></span>
          ${this.label?l`<span class="label">${this.label}</span>`:h}
        </button>
        ${this.badge?l`<span class="badge">${this.badge}</span>`:h}
      </div>
    `}};ie.styles=[p,c`
      :host {
        display: block;
        min-width: 0;
      }
      .cell {
        display: flex;
        flex-direction: column;
        width: 100%;
        box-sizing: border-box;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 68px;
        padding: 10px 4px;
        border-radius: inherit;
        background: var(--ui-color-grouped-surface);
        color: var(--ui-color-label);
        text-align: center;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .cell:hover {
        background: color-mix(in srgb, var(--ui-color-label) 4%, var(--ui-color-grouped-surface));
      }
      .cell:active {
        background: var(--ui-color-fill-2);
        transform: scale(0.97);
      }
      .cell:disabled {
        opacity: 0.45;
        transform: none;
      }
      .icon {
        display: grid;
        place-items: center;
        width: 26px;
        height: 26px;
        padding: 5px;
        border-radius: 8px;
        background: var(--ui-color-primary-soft);
        color: var(--ui-color-primary);
      }
      .icon ::slotted(svg) {
        width: 100%;
        height: 100%;
      }
      .label {
        max-width: 100%;
        font-size: 11px;
        line-height: 1.2;
        color: var(--ui-color-label);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .badge {
        position: absolute;
        top: 6px;
        right: 10px;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        border-radius: 8px;
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
        font-size: 10px;
        font-weight: 600;
        line-height: 16px;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
      .wrap {
        position: relative;
        height: 100%;
      }
      :host([square]) .cell {
        aspect-ratio: 1;
        min-height: 0;
      }
    `];P([o({type:String})],ie.prototype,"label",2);P([o({type:String})],ie.prototype,"badge",2);P([o({type:Boolean,reflect:!0})],ie.prototype,"disabled",2);P([o({type:Boolean,reflect:!0})],ie.prototype,"square",2);ie=P([d("m-grid-item")],ie);
