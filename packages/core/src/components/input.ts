import { html, css, nothing, type PropertyValues } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { emit, nextId } from '../internal/utils.js';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputKind =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'search'
  | 'tel'
  | 'url'
  | 'date'
  | 'time';

/**
 * `<ui-input>` — labelled text field with prefix/suffix slots, hint and error state.
 *
 * @slot prefix - Content before the input (icon, text)
 * @slot suffix - Content after the input (icon, unit)
 * @fires ui-input - `{ value }` on every keystroke
 * @fires ui-change - `{ value }` on native change
 * @fires ui-clear - `{ value: '' }` when the clear button is used
 */
@customElement('ui-input')
export class UiInput extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }

      .label {
        display: block;
        margin-block-end: var(--ui-space-1, 4px);
        font-size: var(--ui-text-sm, 0.875rem);
        font-weight: var(--ui-font-weight-medium, 500);
        color: var(--ui-color-text, #0f172a);
      }

      .required {
        color: var(--ui-color-danger, #dc2626);
      }

      .field {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2, 8px);
        min-block-size: 2.5rem;
        padding: 0 var(--ui-space-3, 12px);
        background: var(--ui-color-surface, #fff);
        border: 1px solid var(--ui-color-border-strong, #cbd5e1);
        border-radius: var(--ui-radius-md, 12px);
        box-shadow: 0 0 0 0 var(--ui-color-focus-ring, rgb(37 99 235 / 0.45));
        transition:
          border-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          box-shadow var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      :host([size='sm']) .field {
        min-block-size: 2rem;
        padding-inline: var(--ui-space-2, 8px);
        border-radius: var(--ui-radius-sm, 8px);
      }

      :host([size='lg']) .field {
        min-block-size: 3rem;
        padding-inline: var(--ui-space-4, 16px);
        border-radius: var(--ui-radius-lg, 16px);
      }

      .field:focus-within {
        border-color: var(--ui-color-primary, #2563eb);
        box-shadow: 0 0 0 4px var(--ui-color-focus-ring, rgb(37 99 235 / 0.45));
      }

      .field.shake {
        animation: ui-input-shake var(--ui-duration-slow, 320ms) var(--ui-ease-spring, ease);
      }

      @keyframes ui-input-shake {
        0%,
        100% {
          transform: translateX(0);
        }
        20% {
          transform: translateX(-4px);
        }
        40% {
          transform: translateX(4px);
        }
        65% {
          transform: translateX(-2px);
        }
        85% {
          transform: translateX(2px);
        }
      }

      .field.invalid {
        border-color: var(--ui-color-danger, #dc2626);
      }

      .field.invalid:focus-within {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-danger) 35%, transparent);
      }

      :host([disabled]) .field {
        background: var(--ui-color-surface-muted, #f8fafc);
        border-color: var(--ui-color-border, #e2e8f0);
        color: var(--ui-color-text-subtle, #64748b);
        transition: none;
        box-shadow: none;
      }

      input {
        flex: 1 1 auto;
        min-inline-size: 0;
        padding: 0;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: var(--ui-text-md, 1rem);
        line-height: var(--ui-leading-normal, 1.6);
      }

      input:focus {
        outline: none;
      }

      input::placeholder {
        color: var(--ui-color-text-subtle, #64748b);
        opacity: 1;
      }

      input:disabled {
        cursor: not-allowed;
      }

      ::slotted(*) {
        display: inline-flex;
        align-items: center;
        gap: var(--ui-space-1, 4px);
        color: var(--ui-color-text-muted, #475569);
        font-size: var(--ui-text-sm, 0.875rem);
        flex: none;
      }

      ::slotted(svg) {
        inline-size: 1em;
        block-size: 1em;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
      }

      .hint {
        margin-block-start: var(--ui-space-1, 4px);
        font-size: var(--ui-text-xs, 0.75rem);
        line-height: var(--ui-leading-snug, 1.375);
        color: var(--ui-color-text-muted, #475569);
      }

      .hint.error {
        color: var(--ui-color-danger, #dc2626);
      }

      .clear {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 1.5rem;
        block-size: 1.5rem;
        padding: 0;
        border: 0;
        border-radius: var(--ui-radius-full, 9999px);
        background: var(--ui-color-neutral-soft, #f1f5f9);
        color: var(--ui-color-text-muted, #475569);
        cursor: pointer;
        flex: none;
      }

      .clear:hover {
        background: var(--ui-color-neutral-soft-hover, #e2e8f0);
      }

      .clear:focus-visible {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: 2px;
      }

      @container (max-width: 320px) {
        .hint {
          font-size: var(--ui-text-xs, 0.75rem);
        }
      }

      @media (max-width: 640px) {
        input {
          font-size: 1rem;
        }
      }
    `,
  ];

  private readonly uid = nextId('ui-input');

  @property() label = '';
  @property() hint = '';
  @property() error = '';
  @property() placeholder = '';
  @property() value = '';
  @property({ reflect: true }) type: InputKind = 'text';
  @property() name = '';
  @property({ reflect: true }) size: InputSize = 'md';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) readonly = false;
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ type: Boolean, reflect: true }) clearable = false;
  @property() autocomplete = '';
  @property() inputmode = '';
  @property({ type: Number }) maxlength?: number;
  @property() ariaLabel = '';

  override render() {
    const describedBy = this.error || this.hint ? `${this.uid}-hint` : nothing;
    const invalid = Boolean(this.error);
    return html`
      ${this.label
        ? html`<label class="label" part="label" for=${`${this.uid}-input`}>
            ${this.label}${this.required
              ? html`<span class="required" aria-hidden="true"> *</span>`
              : nothing}
          </label>`
        : nothing}
      <div class="field ${invalid ? 'invalid' : ''}" part="field">
        <slot name="prefix"></slot>
        <input
          id=${`${this.uid}-input`}
          part="input"
          .value=${this.value}
          type=${this.type}
          name=${this.name || nothing}
          placeholder=${this.placeholder || nothing}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          autocomplete=${this.autocomplete || nothing}
          inputmode=${this.inputmode || nothing}
          maxlength=${this.maxlength ?? nothing}
          aria-label=${this.ariaLabel || nothing}
          aria-invalid=${invalid ? 'true' : nothing}
          aria-describedby=${describedBy}
          @input=${this.handleInput}
          @change=${this.handleChange}
        />
        ${this.clearable && this.value && !this.disabled
          ? html`<button
              class="clear"
              part="clear-button"
              type="button"
              aria-label=${this.t('input.clear')}
              @click=${this.handleClear}
            >
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>`
          : nothing}
        <slot name="suffix"></slot>
      </div>
      ${this.error || this.hint
        ? html`<div
            class="hint ${invalid ? 'error' : ''}"
            part="hint"
            id=${`${this.uid}-hint`}
            aria-live=${invalid ? 'polite' : nothing}
          >
            ${this.error || this.hint}
          </div>`
        : nothing}
    `;
  }

  override updated(changed: PropertyValues): void {
    if (changed.has('error') && this.error && !changed.get('error')) {
      const field = this.renderRoot.querySelector('.field');
      if (field) {
        field.classList.remove('shake');
        void (field as HTMLElement).offsetWidth;
        field.classList.add('shake');
        field.addEventListener('animationend', () => field.classList.remove('shake'), { once: true });
      }
    }
  }

  override focus(options?: FocusOptions) {
    this.shadowRoot?.querySelector('input')?.focus(options);
  }

  private handleInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    emit(this, 'ui-input', { value: this.value });
  }

  private handleChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    emit(this, 'ui-change', { value: this.value });
  }

  private handleClear() {
    this.value = '';
    emit(this, 'ui-input', { value: '' });
    emit(this, 'ui-change', { value: '' });
    emit(this, 'ui-clear', { value: '' });
    this.focus();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-input': UiInput;
  }
}
