import { html, css, nothing } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property, state } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { emit, nextId } from '../internal/utils.js';

export type TooltipPlacement = 'top' | 'right' | 'bottom' | 'left';

/**
 * `<ui-tooltip>` — hover/focus tooltip that also works from the keyboard.
 * Wraps slotted content and sets `aria-describedby` on the focused trigger.
 *
 * @slot - Trigger content
 * @slot content - Rich tooltip content (falls back to the `content` attribute)
 * @fires ui-show - Tooltip became visible
 * @fires ui-hide - Tooltip was hidden
 */
@customElement('ui-tooltip')
export class UiTooltip extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
      }

      .bubble {
        position: absolute;
        z-index: var(--ui-z-tooltip, 1700);
        max-inline-size: min(var(--ui-tooltip-max-width, 16rem), 80vw);
        padding: var(--ui-space-2, 8px) var(--ui-space-3, 12px);
        background: var(--ui-color-neutral-active, #334155);
        color: #fff;
        border-radius: var(--ui-radius-md, 12px);
        box-shadow: var(--ui-shadow-2, 0 4px 6px rgb(15 23 42 / 0.1));
        font-size: var(--ui-text-xs, 0.75rem);
        line-height: var(--ui-leading-snug, 1.35);
        text-align: start;
        white-space: normal;
        overflow-wrap: anywhere;
        pointer-events: none;
        animation: ui-tooltip-in var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease);
      }

      .bubble[data-placement='top'] {
        inset-block-end: calc(100% + 8px);
        inset-inline-start: 50%;
        transform: translateX(-50%);
      }

      .bubble[data-placement='bottom'] {
        inset-block-start: calc(100% + 8px);
        inset-inline-start: 50%;
        transform: translateX(-50%);
      }

      .bubble[data-placement='left'] {
        inset-inline-end: calc(100% + 8px);
        inset-block-start: 50%;
        transform: translateY(-50%);
      }

      .bubble[data-placement='right'] {
        inset-inline-start: calc(100% + 8px);
        inset-block-start: 50%;
        transform: translateY(-50%);
      }

      .bubble[data-placement='top'] {
        animation-name: ui-tooltip-in-top;
      }

      .bubble[data-placement='bottom'] {
        animation-name: ui-tooltip-in-bottom;
      }

      .bubble[data-placement='left'] {
        animation-name: ui-tooltip-in-left;
      }

      .bubble[data-placement='right'] {
        animation-name: ui-tooltip-in-right;
      }

      @keyframes ui-tooltip-in-top {
        from {
          opacity: 0;
          transform: translate(-50%, 2px);
        }
      }

      @keyframes ui-tooltip-in-bottom {
        from {
          opacity: 0;
          transform: translate(-50%, -2px);
        }
      }

      @keyframes ui-tooltip-in-left {
        from {
          opacity: 0;
          transform: translate(2px, -50%);
        }
      }

      @keyframes ui-tooltip-in-right {
        from {
          opacity: 0;
          transform: translate(-2px, -50%);
        }
      }
    `,
  ];

  private readonly uid = nextId('ui-tooltip');
  private showTimer?: number;
  private describedEl: HTMLElement | null = null;

  @property() content = '';
  @property({ reflect: true }) placement: TooltipPlacement = 'top';
  /** Delay before showing on hover (focus shows immediately). */
  @property({ type: Number }) delay = 200;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ attribute: 'max-width' }) maxWidth = '16rem';
  @state() private visible = false;

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('pointerenter', this.handlePointerEnter);
    this.addEventListener('pointerleave', this.handlePointerLeave);
    this.addEventListener('focusin', this.handleFocusIn);
    this.addEventListener('focusout', this.handleFocusOut);
    this.addEventListener('keydown', this.handleKeydown);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('pointerenter', this.handlePointerEnter);
    this.removeEventListener('pointerleave', this.handlePointerLeave);
    this.removeEventListener('focusin', this.handleFocusIn);
    this.removeEventListener('focusout', this.handleFocusOut);
    this.removeEventListener('keydown', this.handleKeydown);
    this.clearTimer();
  }

  override render() {
    return html`
      <slot></slot>
      ${this.visible
        ? html`<div
            class="bubble"
            part="bubble"
            role="tooltip"
            id=${`${this.uid}-bubble`}
            data-placement=${this.placement}
            style=${`--ui-tooltip-max-width:${this.maxWidth}`}
          >
            <slot name="content">${this.content}</slot>
          </div>`
        : nothing}
    `;
  }

  private handlePointerEnter = () => {
    if (this.disabled || this.visible) return;
    this.clearTimer();
    this.showTimer = window.setTimeout(() => this.show(), Math.max(this.delay, 0));
  };

  private handlePointerLeave = () => {
    this.clearTimer();
    if (this.matches(':focus-within')) return;
    this.hide();
  };

  private handleFocusIn = (event: FocusEvent) => {
    if (this.disabled) return;
    this.clearTimer();
    this.describedEl = (event.target as HTMLElement) ?? null;
    this.show();
  };

  private handleFocusOut = (event: FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (next && this.contains(next)) return;
    this.hide();
  };

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.visible) {
      event.stopPropagation();
      this.hide();
    }
  };

  private show() {
    if (this.disabled || this.visible) return;
    this.visible = true;
    this.applyDescribedBy();
    emit(this, 'ui-show', {});
  }

  private hide() {
    if (!this.visible) return;
    this.visible = false;
    this.clearDescribedBy();
    emit(this, 'ui-hide', {});
  }

  private applyDescribedBy() {
    const target = this.describedEl ?? (this.firstElementChild as HTMLElement | null);
    if (!target) return;
    const existing = target.getAttribute('aria-describedby');
    const ids = existing ? existing.split(/\s+/).filter(Boolean) : [];
    if (!ids.includes(`${this.uid}-bubble`)) ids.push(`${this.uid}-bubble`);
    target.setAttribute('aria-describedby', ids.join(' '));
    this.describedEl = target;
  }

  private clearDescribedBy() {
    if (!this.describedEl) return;
    const existing = this.describedEl.getAttribute('aria-describedby');
    if (!existing) return;
    const ids = existing.split(/\s+/).filter((id) => id !== `${this.uid}-bubble`);
    if (ids.length) {
      this.describedEl.setAttribute('aria-describedby', ids.join(' '));
    } else {
      this.describedEl.removeAttribute('aria-describedby');
    }
    this.describedEl = null;
  }

  private clearTimer() {
    if (this.showTimer !== undefined) {
      window.clearTimeout(this.showTimer);
      this.showTimer = undefined;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-tooltip': UiTooltip;
  }
}
