import { html, css, type PropertyValues } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { emit } from '../internal/utils.js';

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger';

export interface ToastOptions {
  message: string;
  heading?: string;
  variant?: ToastVariant;
  /** Auto-dismiss delay in ms. 0 keeps the toast until dismissed. */
  duration?: number;
  closable?: boolean;
}

/**
 * `<ui-toast>` — transient notification with timer, pause-on-hover and
 * `role="status"`/`role="alert"` semantics.
 *
 * @slot action - Optional inline action
 * @fires ui-close - When dismissed by timer, close button or Escape
 */
@customElement('ui-toast')
export class UiToast extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }

      :host(:not([open])) {
        display: none;
      }

      .toast {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: var(--ui-space-3, 12px);
        overflow: hidden;
        padding: var(--ui-space-3, 12px) var(--ui-space-4, 16px);
        background: var(--ui-color-surface, #fff);
        border: 1px solid var(--ui-color-border-subtle, #e2e8f0);
        border-radius: var(--ui-radius-lg, 16px);
        box-shadow: var(--ui-shadow-3, 0 10px 15px rgb(15 23 42 / 0.1));
        font-size: var(--ui-text-sm, 0.875rem);
        color: var(--ui-color-text, #0f172a);
        animation: ui-toast-in var(--ui-duration-slow, 320ms) var(--ui-ease-spring, ease);
      }

      .icon {
        display: inline-flex;
        flex: none;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        margin-block-start: 1px;
        color: var(--ui-color-primary, #2563eb);
      }

      .content {
        flex: 1 1 auto;
        min-inline-size: 0;
        display: flex;
        flex-direction: column;
        gap: var(--ui-space-1, 4px);
      }

      .heading {
        font-weight: var(--ui-font-weight-semibold, 600);
        line-height: var(--ui-leading-snug, 1.375);
      }

      .message {
        color: var(--ui-color-text-muted, #475569);
        line-height: var(--ui-leading-normal, 1.5);
        overflow-wrap: anywhere;
      }

      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 1.75rem;
        block-size: 1.75rem;
        padding: 0;
        border: 0;
        border-radius: var(--ui-radius-full, 9999px);
        background: transparent;
        color: var(--ui-color-text-subtle, #64748b);
        cursor: pointer;
        flex: none;
      }

      .close:hover {
        background: var(--ui-color-neutral-soft, #f1f5f9);
      }

      .close:focus-visible {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: 2px;
      }

      :host([variant='success']) .icon {
        color: var(--ui-color-success, #059669);
      }

      :host([variant='warning']) .icon {
        color: var(--ui-color-warning, #f59e0b);
      }

      :host([variant='danger']) .icon {
        color: var(--ui-color-danger, #dc2626);
      }

      :host([variant='success']) .toast {
        border-inline-start: 4px solid var(--ui-color-success, #059669);
      }

      :host([variant='warning']) .toast {
        border-inline-start: 4px solid var(--ui-color-warning, #f59e0b);
      }

      :host([variant='danger']) .toast {
        border-inline-start: 4px solid var(--ui-color-danger, #dc2626);
      }

      .progress {
        position: absolute;
        inset-block-end: 0;
        inset-inline-start: 0;
        block-size: 2px;
        inline-size: 100%;
        background: var(--ui-color-primary, #2563eb);
        opacity: 0.45;
        transform-origin: left center;
        animation: ui-toast-progress var(--ui-toast-duration, 5000ms) linear forwards;
      }

      :host([variant='success']) .progress {
        background: var(--ui-color-success);
      }

      :host([variant='warning']) .progress {
        background: var(--ui-color-warning);
      }

      :host([variant='danger']) .progress {
        background: var(--ui-color-danger);
      }

      .progress {
        transition: opacity var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease);
      }

      .toast:hover .progress,
      .toast:focus-within .progress {
        animation-play-state: paused;
        opacity: 0.8;
      }

      @keyframes ui-toast-in {
        from {
          opacity: 0;
          transform: translateX(115%) scale(0.98);
        }
      }

      @keyframes ui-toast-in-mobile {
        from {
          opacity: 0;
          transform: translateY(110%);
        }
      }

      @media (max-width: 640px) {
        .toast {
          animation-name: ui-toast-in-mobile;
        }
      }

      @keyframes ui-toast-progress {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }
    `,
  ];

  @property({ reflect: true }) variant: ToastVariant = 'info';
  @property() heading = '';
  @property() message = '';
  /** Auto-dismiss delay in ms (0 = persistent). */
  @property({ type: Number }) duration = 5000;
  @property({ type: Boolean }) closable = true;
  @property({ type: Boolean, reflect: true }) open = true;

  private timer?: number;
  private startedAt = 0;
  private remaining = 0;
  private paused = false;
  private timerInitialized = false;

  override updated(changed: PropertyValues<this>): void {
    if (!this.timerInitialized) {
      this.timerInitialized = true;
      this.remaining = this.duration;
      this.startTimer();
      return;
    }
    if (changed.has('duration') || (changed.has('open') && this.open)) {
      this.stopTimer();
      this.remaining = this.duration;
      this.paused = false;
      this.startTimer();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopTimer();
  }

  override render() {
    const urgent = this.variant === 'danger' || this.variant === 'warning';
    return html`
      <div
        class="toast"
        part="toast"
        role=${urgent ? 'alert' : 'status'}
        aria-live=${urgent ? 'assertive' : 'polite'}
        aria-atomic="true"
        style=${this.duration > 0 ? `--ui-toast-duration:${this.duration}ms` : undefined}
        @mouseenter=${this.pause}
        @mouseleave=${this.resume}
        @focusin=${this.pause}
        @focusout=${this.resume}
        @keydown=${this.handleKeydown}
      >
        <span class="icon" part="icon" aria-hidden="true">${this.renderIcon()}</span>
        <div class="content" part="content">
          ${this.heading ? html`<div class="heading" part="heading">${this.heading}</div>` : null}
          <div class="message" part="message">
            <slot>${this.message}</slot>
          </div>
          <slot name="action"></slot>
        </div>
        ${this.closable
          ? html`<button
              class="close"
              part="close-button"
              type="button"
              aria-label=${this.t('toast.close')}
              @click=${this.dismiss}
            >
              <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
                <path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>`
          : null}
        ${this.duration > 0 && this.open ? html`<span class="progress" part="progress"></span>` : null}
      </div>
    `;
  }

  private renderIcon() {
    switch (this.variant) {
      case 'success':
        return html`<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm4.28 6.03-5 5a1 1 0 0 1-1.42 0l-2.14-2.14a1 1 0 0 1 1.42-1.42l1.43 1.43 4.29-4.29a1 1 0 0 1 1.42 1.42Z" />
        </svg>`;
      case 'warning':
        return html`<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 1.8 19 17.2H1L10 1.8Zm0 4.2a1 1 0 0 0-1 1v4a1 1 0 1 0 2 0v-4a1 1 0 0 0-1-1Zm0 8.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" />
        </svg>`;
      case 'danger':
        return html`<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 4a1 1 0 0 1 1 1v4.2a1 1 0 1 1-2 0V6.5a1 1 0 0 1 1-1Zm0 8.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
        </svg>`;
      default:
        return html`<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3.6a1.1 1.1 0 0 1 1.1 1.1v4.7a1.1 1.1 0 0 1-2.2 0V6.2A1.1 1.1 0 0 1 10 5.1Zm0 9.7a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
        </svg>`;
    }
  }

  private startTimer() {
    if (this.duration <= 0 || !this.open) return;
    this.startedAt = Date.now();
    this.timer = window.setTimeout(() => this.dismiss(), Math.max(this.remaining, 0));
  }

  private stopTimer() {
    if (this.timer !== undefined) {
      window.clearTimeout(this.timer);
      this.timer = undefined;
    }
  }

  private pause = () => {
    if (this.paused || this.duration <= 0) return;
    this.paused = true;
    this.remaining -= Date.now() - this.startedAt;
    this.stopTimer();
  };

  private resume = (event?: Event) => {
    if (!this.paused) return;
    const related = (event as FocusEvent | undefined)?.relatedTarget as Node | null;
    if (event?.type === 'focusout' && related && this.contains(related)) return;
    this.paused = false;
    this.startTimer();
  };

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.closable) {
      event.stopPropagation();
      this.dismiss();
    }
  };

  /** Dismisses the toast and emits `ui-close`. */
  dismiss() {
    if (!this.open) return;
    this.stopTimer();
    this.open = false;
    emit(this, 'ui-close', {});
  }
}

/**
 * `<ui-toaster>` — fixed toast stack. `showToast()` creates one lazily.
 */
@customElement('ui-toaster')
export class UiToaster extends UiElement {
  static override styles = css`
    :host {
      position: fixed;
      inset-block-end: var(--ui-space-4, 16px);
      inset-inline-end: var(--ui-space-4, 16px);
      z-index: var(--ui-z-toast, 1600);
      display: flex;
      flex-direction: column;
      gap: var(--ui-space-2, 8px);
      inline-size: min(92vw, 24rem);
      max-block-size: calc(100dvh - 2rem);
      overflow-y: auto;
      pointer-events: none;
    }

    .stack {
      display: contents;
    }

    ::slotted(*) {
      pointer-events: auto;
    }

    @media (max-width: 640px) {
      :host {
        inset-inline: var(--ui-space-2, 8px);
        inset-block-end: calc(var(--ui-space-2, 8px) + env(safe-area-inset-bottom, 0px));
        inline-size: auto;
      }
    }
  `;

  override render() {
    return html`<div class="stack" role="region" aria-label=${this.t('toast.region')}><slot></slot></div>`;
  }
}

let sharedToaster: UiToaster | null = null;

function ensureToaster(): UiToaster {
  if (!sharedToaster || !sharedToaster.isConnected) {
    sharedToaster = document.createElement('ui-toaster') as UiToaster;
    document.body.append(sharedToaster);
  }
  return sharedToaster;
}

/** Creates a toast in a shared stack and removes it after dismissal. */
export function showToast(options: ToastOptions): UiToast {
  const toaster = ensureToaster();
  const toast = document.createElement('ui-toast') as UiToast;
  toast.message = options.message;
  if (options.heading !== undefined) toast.heading = options.heading;
  if (options.variant !== undefined) toast.variant = options.variant;
  if (options.duration !== undefined) toast.duration = options.duration;
  if (options.closable !== undefined) toast.closable = options.closable;
  toast.addEventListener('ui-close', () => toast.remove(), { once: true });
  toaster.append(toast);
  return toast;
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-toast': UiToast;
    'ui-toaster': UiToaster;
  }
}
