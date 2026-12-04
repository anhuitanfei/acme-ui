import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-radio')
export class DRadio extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
        vertical-align: middle;
      }
      button {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 2px 0;
        text-align: left;
      }
      .mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        flex: none;
        border-radius: 50%;
        border: 1.5px solid var(--ui-color-border-strong);
        transition: border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--ui-color-primary);
        transform: scale(0);
        transition: transform var(--ui-duration-base) var(--ui-ease-spring);
      }
      button[aria-checked='true'] .mark {
        border-color: var(--ui-color-primary);
      }
      button[aria-checked='true'] .dot {
        transform: scale(1);
      }
      button:disabled {
        opacity: 0.42;
      }
      .label {
        font-size: var(--ui-text-body-dense);
        color: var(--ui-color-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .dot {
          transition: none;
        }
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() label = '';
  @property() value = '';
  @property() name = '';

  private select = () => {
    if (this.disabled || this.checked) return;
    this.checked = true;
    this.emit('d-change', { value: this.value });
    const group = this.closest('d-radio-group');
    group?.querySelectorAll<DRadio>('d-radio').forEach((radio) => {
      if (radio !== this) radio.checked = false;
    });
  };

  override render() {
    return html`
      <button
        part="radio"
        type="button"
        role="radio"
        aria-checked=${this.checked ? 'true' : 'false'}
        ?disabled=${this.disabled}
        @click=${this.select}
      >
        <span class="mark" aria-hidden="true"><span class="dot"></span></span>
        ${this.label ? html`<span class="label">${this.label}</span>` : ''}
      </button>
    `;
  }
}

@customElement('d-radio-group')
export class DRadioGroup extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      :host([orientation='horizontal']) {
        flex-direction: row;
        gap: 20px;
        flex-wrap: wrap;
      }
      .label {
        font-size: var(--ui-text-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
        margin-bottom: 2px;
      }
    `,
  ];

  @property() label = '';
  @property() value = '';
  @property({ reflect: true }) orientation: 'vertical' | 'horizontal' = 'vertical';

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'radiogroup');
    if (this.label) this.setAttribute('aria-label', this.label);
    this.addEventListener('d-change', this.onChange as EventListener);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('d-change', this.onChange as EventListener);
  }

  private onChange = (event: CustomEvent<{ value: string }>) => {
    this.value = event.detail.value;
  };

  override render() {
    return html`${this.label ? html`<div class="label">${this.label}</div>` : ''}<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-radio': DRadio;
    'd-radio-group': DRadioGroup;
  }
}
