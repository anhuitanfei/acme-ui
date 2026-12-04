import { html, css, nothing, type PropertyValues } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { emit, nextId } from '../internal/utils.js';

export type CheckboxSize = 'sm' | 'md';
export interface CheckboxChangeDetail {
  checked: boolean;
  indeterminate: boolean;
}

/**
 * `<ui-checkbox>` — native checkbox semantics with a stroke-dashoffset draw
 * animation for the check mark. Keyboard and form behaviour come from the
 * underlying `<input type="checkbox">`.
 *
 * @fires ui-change - `{ checked, indeterminate }`
 */
@customElement('ui-checkbox')
export class UiCheckbox extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .root {
        position: relative;
        display: inline-flex;
        align-items: flex-start;
        gap: var(--ui-space-2, 8px);
        cursor: pointer;
      }

      :host([disabled]) .root {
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

      .box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        margin-block-start: 0.1em;
        border: 1.5px solid var(--ui-color-border-strong, rgb(32 29 26 / 0.14));
        border-radius: var(--ui-radius-sm, 8px);
        background: var(--ui-color-surface, #fff);
        color: var(--ui-color-primary-on, #fff);
        flex: none;
        box-shadow: 0 0 0 0 var(--ui-color-focus-ring);
        transition:
          background-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          border-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          box-shadow var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease),
          transform var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease);
      }

      :host([size='sm']) .box {
        inline-size: 1rem;
        block-size: 1rem;
      }

      .control:checked + .box,
      .control:indeterminate + .box {
        border-color: var(--ui-color-primary, #2563eb);
        background: var(--ui-color-primary, #2563eb);
      }

      .control:focus-visible + .box {
        box-shadow: 0 0 0 4px var(--ui-color-focus-ring, rgb(37 99 235 / 0.45));
      }

      .control:active:not(:disabled) + .box {
        transform: scale(0.92);
      }

      .control:disabled + .box {
        background: var(--ui-color-surface-muted, #f5f2ed);
        border-color: var(--ui-color-border, #e2e8f0);
        transition: none;
      }

      .control:checked:disabled + .box {
        background: var(--ui-color-primary-disabled, #9db4ea);
        border-color: transparent;
      }

      svg {
        inline-size: 0.9em;
        block-size: 0.9em;
        overflow: visible;
      }

      .mark,
      .dash {
        fill: none;
        stroke: currentColor;
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .mark {
        stroke-dasharray: 24;
        stroke-dashoffset: 24;
        transition: stroke-dashoffset var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      .dash {
        stroke-dasharray: 10;
        stroke-dashoffset: 10;
        transition: stroke-dashoffset var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      .control:checked + .box .mark {
        stroke-dashoffset: 0;
      }

      .control:indeterminate + .box .mark {
        stroke-dashoffset: 24;
      }

      .control:indeterminate + .box .dash {
        stroke-dashoffset: 0;
      }

      .control:disabled + .box .mark,
      .control:disabled + .box .dash {
        transition: none;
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

  private readonly uid = nextId('ui-checkbox');

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) indeterminate = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ reflect: true }) size: CheckboxSize = 'md';
  @property() label = '';
  @property() name = '';
  @property() value = 'on';
  @property() ariaLabel = '';

  override updated(changed: PropertyValues<this>): void {
    if (!changed.has('checked') && !changed.has('indeterminate')) return;
    const input = this.shadowRoot?.querySelector<HTMLInputElement>('input');
    if (input) {
      input.checked = this.checked;
      input.indeterminate = this.indeterminate;
    }
  }

  override render() {
    return html`
      <label class="root" part="root">
        <input
          class="control"
          part="input"
          type="checkbox"
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          name=${this.name || nothing}
          value=${this.value}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.label ? nothing : this.ariaLabel || this.t('checkbox.label')}
          @change=${this.handleChange}
        />
        <span class="box" part="box" aria-hidden="true">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path class="mark" d="M3.2 8.4l3.1 3.1 6.6-7" />
            <path class="dash" d="M4 8h8" />
          </svg>
        </span>
        ${this.label
          ? html`<span class="label" part="label" id=${`${this.uid}-label`}>${this.label}</span>`
          : nothing}
      </label>
    `;
  }

  private handleChange(event: Event) {
    if (this.disabled) return;
    const input = event.target as HTMLInputElement;
    this.checked = input.checked;
    if (this.indeterminate) this.indeterminate = false;
    emit<CheckboxChangeDetail>(this, 'ui-change', {
      checked: this.checked,
      indeterminate: this.indeterminate,
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-checkbox': UiCheckbox;
  }
}
