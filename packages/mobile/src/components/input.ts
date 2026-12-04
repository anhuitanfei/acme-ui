import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

let uid = 0;

@customElement('m-input')
export class MInput extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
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
      @media (hover: hover) and (pointer: fine) {
        .field:focus-within {
          border-color: var(--ui-color-primary);
          box-shadow: inset 0 0 0 1px var(--ui-color-primary);
        }
      }
      :host([invalid]) .field {
        border-color: var(--ui-color-system-red);
      }
      @media (hover: hover) and (pointer: fine) {
        :host([invalid]) .field:focus-within {
          box-shadow: inset 0 0 0 1px var(--ui-color-system-red);
        }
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
      @media (hover: hover) and (pointer: fine) {
        :host([inset]) .field:focus-within {
          box-shadow: inset 0 0 0 2px var(--ui-color-primary);
        }
        :host([inset][invalid]) .field:focus-within {
          box-shadow: inset 0 0 0 2px var(--ui-color-system-red);
        }
      }
      :host([inset]) input {
        text-align: right;
        height: 44px;
      }
      :host([inset]) .hint {
        margin: 0;
        padding: 0 16px 8px;
      }
    `,
  ];

  @property() label = '';
  @property() hint = '';
  @property() value = '';
  @property() placeholder = '';
  @property() type: 'text' | 'email' | 'password' | 'search' | 'tel' = 'text';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ type: Boolean, reflect: true }) inset = false;
  @property({ type: Boolean }) clearable = false;

  #hintId = `m-input-hint-${++uid}`;

  private onInput = (event: Event) => {
    this.value = (event.target as HTMLInputElement).value;
    this.emit('m-input', { value: this.value });
  };

  private clear = () => {
    this.value = '';
    this.emit('m-input', { value: '' });
    this.renderRoot.querySelector('input')?.focus();
  };

  override render() {
    const input = html`<input
      id=${`${this.#hintId}-field`}
      type=${this.type}
      .value=${this.value}
      placeholder=${this.placeholder}
      ?disabled=${this.disabled}
      aria-invalid=${this.invalid ? 'true' : 'false'}
      aria-label=${this.label || this.placeholder}
      aria-describedby=${this.hint ? this.#hintId : nothing}
      @input=${this.onInput}
    />`;

    const copy = html`
      ${this.clearable && this.value
        ? html`<button class="clear" type="button" aria-label="Clear" @click=${this.clear}>
            <span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <path d="M6 6l12 12M18 6 6 18"></path>
              </svg>
            </span>
          </button>`
        : nothing}
    `;

    return html`
      ${this.inset
        ? html`<div class="field" part="field">
            ${this.label ? html`<span class="label" id=${`${this.#hintId}-label`}>${this.label}</span>` : nothing}
            <span class="leading"><slot name="icon"></slot></span>
            ${input} ${copy}
          </div>`
        : html`
            ${this.label ? html`<div class="label">${this.label}</div>` : nothing}
            <div class="field" part="field">
              <span class="leading"><slot name="icon"></slot></span>
              ${input} ${copy}
            </div>
          `}
      ${this.hint || this.invalid
        ? html`<div class="hint" id=${this.#hintId} part="hint" role=${this.invalid ? 'alert' : nothing}>
            ${this.invalid
              ? html`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M12 7.5v6M12 17h.01"></path>
                </svg>`
              : nothing}
            <span>${this.hint}</span>
          </div>`
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-input': MInput;
  }
}
