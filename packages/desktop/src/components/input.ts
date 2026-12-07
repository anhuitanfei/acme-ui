import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

let instances = 0;

@customElement('d-input')
export class DInput extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }
      label {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-2);
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .field {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border-radius: var(--ui-radius-control);
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface);
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:hover {
        border-color: var(--ui-color-border-strong);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([invalid]) .field {
        border-color: var(--ui-color-danger);
      }
      :host([invalid]) .field:focus-within {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-danger) 14%, transparent);
      }
      :host([disabled]) .field {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      input {
        flex: 1;
        min-width: 0;
        height: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        font-size: 13px;
        outline: none;
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input::placeholder {
        color: var(--ui-color-text-subtle);
      }
      .leading {
        display: inline-flex;
        color: var(--ui-color-text-subtle);
      }
      .leading:empty {
        display: none;
      }
      .clear {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        border-radius: var(--ui-radius-full);
        color: var(--ui-color-text-subtle);
      }
      .clear:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .hint {
        margin-top: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        color: var(--ui-color-text-subtle);
      }
      :host([invalid]) .hint {
        color: var(--ui-color-danger);
      }
    `,
  ];

  @property() label = '';
  @property({ attribute: 'aria-label' }) ariaLabel = '';
  @property() hint = '';
  @property() value = '';
  @property() placeholder = '';
  @property() type: 'text' | 'email' | 'password' | 'search' | 'url' = 'text';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ type: Boolean }) clearable = false;
  private readonly inputId = `d-input-${++instances}`;

  private onInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.emit('d-input', { value: this.value });
  };

  private onChange = () => this.emit('d-change', { value: this.value });

  private clear = () => {
    this.value = '';
    this.emit('d-input', { value: '' });
    this.emit('d-change', { value: '' });
    this.renderRoot.querySelector('input')?.focus();
  };

  override render() {
    return html`
      ${this.label ? html`<label for=${this.inputId}>${this.label}</label>` : nothing}
      <div class="field" part="field">
        <span class="leading"><slot name="icon"></slot></span>
        <input
          id=${this.inputId}
          part="input"
          type=${this.type}
          .value=${this.value}
          placeholder=${this.placeholder}
          aria-label=${this.ariaLabel || (!this.label ? this.placeholder || nothing : nothing)}
          ?disabled=${this.disabled}
          aria-invalid=${this.invalid ? 'true' : 'false'}
          @input=${this.onInput}
          @change=${this.onChange}
        />
        ${this.clearable && this.value
          ? html`<button class="clear" type="button" aria-label="Clear" @click=${this.clear}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>`
          : nothing}
      </div>
      ${this.hint ? html`<div class="hint" part="hint">${this.hint}</div>` : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-input': DInput;
  }
}
