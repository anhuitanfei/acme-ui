import { html, css, nothing, type PropertyValues } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { emit, nextId } from '../internal/utils.js';

export interface RadioItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export type RadioSize = 'sm' | 'md';
export type RadioOrientation = 'vertical' | 'horizontal';
export interface RadioChangeDetail {
  value: string;
}

/**
 * `<ui-radio-group>` — native radio inputs with a drawn ring/core indicator.
 * Arrow keys, Space and roving tabindex are provided by the browser's native
 * radio group behaviour.
 *
 * @fires ui-change - `{ value }`
 */
@customElement('ui-radio-group')
export class UiRadioGroup extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }

      .group {
        display: flex;
        flex-direction: column;
        gap: var(--ui-space-2, 8px);
      }

      :host([orientation='horizontal']) .group {
        flex-direction: row;
        flex-wrap: wrap;
        gap: var(--ui-space-4, 16px);
      }

      .option {
        position: relative;
        display: inline-flex;
        align-items: flex-start;
        gap: var(--ui-space-2, 8px);
        cursor: pointer;
      }

      .option.disabled,
      :host([disabled]) .option {
        cursor: not-allowed;
        opacity: 0.55;
      }

      .control {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        margin: 0;
        opacity: 0;
        pointer-events: none;
      }

      .dot {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        margin-block-start: 0.1em;
        border: 1.5px solid var(--ui-color-border-strong, rgb(32 29 26 / 0.14));
        border-radius: var(--ui-radius-full, 9999px);
        background: var(--ui-color-surface, #fff);
        flex: none;
        box-shadow: 0 0 0 0 var(--ui-color-focus-ring);
        transition:
          border-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          box-shadow var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease),
          transform var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease);
      }

      :host([size='sm']) .dot {
        inline-size: 1rem;
        block-size: 1rem;
      }

      .control:checked + .dot {
        border-color: var(--ui-color-primary, #2563eb);
      }

      .control:focus-visible + .dot {
        box-shadow: 0 0 0 4px var(--ui-color-focus-ring, rgb(37 99 235 / 0.45));
      }

      .control:active:not(:disabled) + .dot {
        transform: scale(0.92);
      }

      .control:disabled + .dot {
        background: var(--ui-color-surface-muted, #f5f2ed);
        border-color: var(--ui-color-border, #e2e8f0);
        transition: none;
      }

      svg {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        overflow: visible;
      }

      .ring {
        fill: none;
        stroke: var(--ui-color-primary, #2563eb);
        stroke-width: 2;
        stroke-dasharray: 44;
        stroke-dashoffset: 44;
        transition: stroke-dashoffset var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      .control:checked + .dot .ring {
        stroke-dashoffset: 0;
      }

      .control:disabled + .dot .ring {
        transition: none;
        stroke: var(--ui-color-primary-disabled, #9db4ea);
      }

      .core {
        position: absolute;
        inset-inline-start: 50%;
        inset-block-start: 50%;
        inline-size: 0.5rem;
        block-size: 0.5rem;
        margin-inline-start: -0.25rem;
        margin-block-start: -0.25rem;
        border-radius: var(--ui-radius-full, 9999px);
        background: var(--ui-color-primary, #2563eb);
        transform: scale(0);
        transition: transform var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease);
      }

      .control:checked + .dot .core {
        transform: scale(1);
      }

      .control:disabled + .dot .core {
        background: var(--ui-color-primary-disabled, #9db4ea);
        transition: none;
      }

      :host([size='sm']) .core {
        inline-size: 0.375rem;
        block-size: 0.375rem;
        margin-inline-start: -0.1875rem;
        margin-block-start: -0.1875rem;
      }

      .label {
        font-size: var(--ui-text-md, 1rem);
        line-height: var(--ui-leading-normal, 1.6);
        color: var(--ui-color-text, #201d1a);
        user-select: none;
      }

      :host([size='sm']) .label {
        font-size: var(--ui-text-sm, 0.875rem);
      }
    `,
  ];

  private readonly uid = nextId('ui-radio');

  @property({ type: Array }) items: RadioItem[] = [];
  @property({ reflect: true }) value = '';
  @property() name = '';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ reflect: true }) size: RadioSize = 'md';
  @property({ reflect: true }) orientation: RadioOrientation = 'vertical';
  @property() ariaLabel = '';

  private get groupName(): string {
    return this.name || `${this.uid}-name`;
  }

  override updated(changed: PropertyValues<this>): void {
    if (!changed.has('value')) return;
    this.shadowRoot?.querySelectorAll<HTMLInputElement>('input').forEach((input) => {
      input.checked = input.value === this.value;
    });
  }

  override render() {
    return html`
      <div
        class="group"
        part="group"
        role="radiogroup"
        aria-label=${this.ariaLabel || this.t('radio.label')}
        aria-required=${this.required ? 'true' : nothing}
        @change=${this.handleChange}
      >
        ${this.items.map((item) => {
          const disabled = this.disabled || item.disabled;
          return html`<label class="option ${disabled ? 'disabled' : ''}" part="option">
            <input
              class="control"
              part="input"
              type="radio"
              name=${this.groupName}
              value=${item.value}
              .checked=${item.value === this.value}
              ?disabled=${disabled}
              ?required=${this.required}
            />
            <span class="dot" part="indicator" aria-hidden="true">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle class="ring" cx="10" cy="10" r="8" />
              </svg>
              <span class="core" part="core"></span>
            </span>
            <span class="label" part="label">${item.label}</span>
          </label>`;
        })}
      </div>
    `;
  }

  private handleChange(event: Event) {
    if (this.disabled) return;
    const input = event.target as HTMLInputElement;
    if (!input.checked) return;
    this.value = input.value;
    emit<RadioChangeDetail>(this, 'ui-change', { value: this.value });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-radio-group': UiRadioGroup;
  }
}
