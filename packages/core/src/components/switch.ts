import { html, css, nothing, type PropertyValues } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property, state } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { clamp, emit, nextId } from '../internal/utils.js';

export type SwitchSize = 'sm' | 'md';
export interface SwitchChangeDetail {
  checked: boolean;
}

/**
 * `<ui-switch>` — toggle with an elastic thumb, gradient track and pointer drag.
 *
 * @fires ui-change - `{ checked }` when the value changes
 */
@customElement('ui-switch')
export class UiSwitch extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .root {
        display: inline-flex;
        align-items: center;
        gap: var(--ui-space-3, 12px);
        cursor: pointer;
      }

      :host([disabled]) .root {
        cursor: not-allowed;
        opacity: 0.55;
      }

      .switch {
        position: relative;
        display: inline-flex;
        align-items: center;
        padding: 0;
        border: 0;
        background: transparent;
        cursor: inherit;
        flex: none;
        touch-action: none;
        --ui-switch-travel: 1.25rem;
        --ui-switch-base: 0px;
      }

      :host([size='sm']) .switch {
        --ui-switch-travel: 1rem;
      }

      .track {
        position: relative;
        display: inline-flex;
        align-items: center;
        inline-size: 2.75rem;
        block-size: 1.5rem;
        padding: 2px;
        border: 1px solid var(--ui-color-border-strong, rgb(32 29 26 / 0.14));
        border-radius: var(--ui-radius-full, 9999px);
        background: linear-gradient(
          180deg,
          var(--ui-color-surface-muted, #f5f2ed),
          var(--ui-color-surface-sunken, #f0ece5)
        );
        box-shadow: var(--ui-shadow-inner, inset 0 1px 2px rgb(32 29 26 / 0.05));
        transition:
          background var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease),
          border-color var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease),
          box-shadow var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      :host([size='sm']) .track {
        inline-size: 2.25rem;
        block-size: 1.25rem;
      }

      .switch[aria-checked='true'] .track {
        border-color: transparent;
        background: linear-gradient(
          135deg,
          var(--ui-color-primary-hover, #3b5bdb),
          var(--ui-color-primary, #4263eb)
        );
        box-shadow: 0 2px 6px var(--ui-color-focus-ring, rgb(66 99 235 / 0.35));
      }

      .thumb {
        position: absolute;
        inset-inline-start: 2px;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        border-radius: var(--ui-radius-full, 9999px);
        background: var(--ui-color-surface, #fff);
        box-shadow: var(--ui-shadow-1, 0 1px 2px rgb(32 29 26 / 0.12));
        transform: translateX(var(--ui-switch-offset, var(--ui-switch-base, 0px)));
        transition: transform var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease);
        will-change: transform;
      }

      :host([size='sm']) .thumb {
        inline-size: 1rem;
        block-size: 1rem;
      }

      .switch[aria-checked='true'] {
        --ui-switch-base: var(--ui-switch-travel, 1.25rem);
      }

      .switch.dragging .thumb {
        transition: none;
      }

      .switch:focus-visible .track {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: 3px;
      }

      :host([disabled]) .track,
      :host([disabled]) .thumb {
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

  private readonly uid = nextId('ui-switch');
  private dragStart: number | null = null;
  private dragStartOffset = 0;
  private dragMax = 0;
  private dragMoved = false;

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ reflect: true }) size: SwitchSize = 'md';
  @property() label = '';
  @property() name = '';
  @property() value = 'on';
  @property() ariaLabel = '';
  @state() private dragOffset: number | null = null;

  override updated(changed: PropertyValues<this>): void {
    if ((changed as Map<PropertyKey, unknown>).has('dragOffset') && this.dragOffset !== null) {
      const button = this.shadowRoot?.querySelector('.switch');
      button?.classList.add('dragging');
    }
  }

  override render() {
    const labelledBy = this.label ? `${this.uid}-label` : nothing;
    return html`
      <span class="root" part="root">
        <button
          class="switch"
          part="switch"
          type="button"
          role="switch"
          aria-checked=${this.checked ? 'true' : 'false'}
          aria-labelledby=${labelledBy}
          aria-label=${!this.label && this.ariaLabel ? this.ariaLabel : !this.label ? this.t('switch.label') : nothing}
          ?disabled=${this.disabled}
          style=${this.dragOffset === null ? nothing : `--ui-switch-offset:${this.dragOffset}px`}
          @click=${this.handleClick}
          @pointerdown=${this.handlePointerDown}
        >
          <span class="track" part="track"><span class="thumb" part="thumb"></span></span>
        </button>
        ${this.label
          ? html`<span class="label" part="label" id=${`${this.uid}-label`}>${this.label}</span>`
          : nothing}
      </span>
      ${this.name
        ? html`<input type="hidden" name=${this.name} .value=${this.checked ? this.value : ''} />`
        : nothing}
    `;
  }

  private handleClick() {
    if (this.dragMoved) {
      this.dragMoved = false;
      return;
    }
    this.toggle();
  }

  private toggle() {
    if (this.disabled) return;
    this.checked = !this.checked;
    emit<SwitchChangeDetail>(this, 'ui-change', { checked: this.checked });
  }

  private handlePointerDown = (event: PointerEvent) => {
    if (this.disabled || event.button !== 0) return;
    const track = this.shadowRoot?.querySelector<HTMLElement>('.track');
    const thumb = this.shadowRoot?.querySelector<HTMLElement>('.thumb');
    if (!track || !thumb) return;
    this.dragMax = Math.max(0, track.clientWidth - thumb.offsetWidth - 4);
    this.dragStart = event.clientX;
    this.dragStartOffset = this.checked ? this.dragMax : 0;
    this.dragMoved = false;
    this.dragOffset = this.dragStartOffset;
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    document.addEventListener('pointermove', this.handlePointerMove);
    document.addEventListener('pointerup', this.handlePointerUp, { once: true });
    document.addEventListener('pointercancel', this.handlePointerUp, { once: true });
  };

  private handlePointerMove = (event: PointerEvent) => {
    if (this.dragStart === null) return;
    const delta = event.clientX - this.dragStart;
    if (Math.abs(delta) > 3) this.dragMoved = true;
    this.dragOffset = clamp(this.dragStartOffset + delta, 0, this.dragMax);
  };

  private handlePointerUp = () => {
    document.removeEventListener('pointermove', this.handlePointerMove);
    if (this.dragStart === null) return;
    const next = this.dragOffset !== null ? this.dragOffset > this.dragMax / 2 : this.checked;
    this.dragStart = null;
    this.dragOffset = null;
    this.shadowRoot?.querySelector('.switch')?.classList.remove('dragging');
    if (next !== this.checked && !this.disabled) {
      this.checked = next;
      emit<SwitchChangeDetail>(this, 'ui-change', { checked: next });
    }
    if (this.dragMoved) {
      window.setTimeout(() => {
        this.dragMoved = false;
      }, 0);
    }
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-switch': UiSwitch;
  }
}
