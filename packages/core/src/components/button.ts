import { html, css, nothing } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * `<ui-button>` — framework-agnostic button built on Lit.
 *
 * @slot - Button label
 * @slot icon-start - Optional leading icon
 * @slot icon-end - Optional trailing icon
 * @fires click - Native composed click (not fired while disabled/loading)
 */
@customElement('ui-button')
export class UiButton extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      :host([full-width]) {
        display: block;
        width: 100%;
      }

      :host([hidden]) {
        display: none !important;
      }

      button {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--ui-space-2, 8px);
        inline-size: 100%;
        min-block-size: 2.5rem;
        padding: 0 var(--ui-space-4, 16px);
        border: 1px solid transparent;
        border-radius: var(--ui-radius-md, 12px);
        font: inherit;
        font-size: var(--ui-text-sm, 0.875rem);
        font-weight: var(--ui-font-weight-medium, 500);
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        transition:
          background-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          border-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          box-shadow var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          transform var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease);
      }

      button > slot,
      button > .label,
      button > .spinner,
      button > .sr-only {
        position: relative;
        z-index: 1;
      }

      .ripple-host {
        position: absolute;
        inset: 0;
        z-index: 0;
        overflow: hidden;
        border-radius: inherit;
        pointer-events: none;
      }

      .ripple {
        position: absolute;
        left: var(--ripple-x, 50%);
        top: var(--ripple-y, 50%);
        inline-size: var(--ripple-size, 240px);
        block-size: var(--ripple-size, 240px);
        margin-inline-start: calc(var(--ripple-size, 240px) / -2);
        margin-block-start: calc(var(--ripple-size, 240px) / -2);
        border-radius: var(--ui-radius-full, 9999px);
        background: currentColor;
        opacity: 0.24;
        transform: scale(0);
        animation: ui-button-ripple var(--ui-duration-slower, 480ms) var(--ui-ease-out, ease-out) forwards;
        pointer-events: none;
      }

      @keyframes ui-button-ripple {
        to {
          opacity: 0;
          transform: scale(1);
        }
      }

      button:active:not(:disabled) {
        transform: scale(0.98);
        box-shadow: var(--ui-shadow-1, none);
      }

      button:disabled {
        transition: none;
      }

      :host([loading]) button {
        transform: none;
      }

      button:focus-visible {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: 2px;
        box-shadow: 0 0 0 4px var(--ui-color-focus-ring, rgb(37 99 235 / 0.45));
      }

      :host([size='sm']) button {
        min-block-size: 2rem;
        padding-inline: var(--ui-space-3, 12px);
        font-size: var(--ui-text-xs, 0.75rem);
        border-radius: var(--ui-radius-sm, 8px);
      }

      :host([size='lg']) button {
        min-block-size: 3rem;
        padding-inline: var(--ui-space-5, 20px);
        font-size: var(--ui-text-md, 1rem);
        border-radius: var(--ui-radius-lg, 16px);
      }

      :host([variant='primary']) button {
        background: var(--ui-color-primary, #2563eb);
        color: var(--ui-color-primary-on, #fff);
        box-shadow: var(--ui-shadow-xs, none);
      }

      :host([variant='primary']) button:hover:not(:disabled) {
        background: var(--ui-color-primary-hover, #1d4ed8);
      }

      :host([variant='primary']) button:active:not(:disabled) {
        background: var(--ui-color-primary-active, #1e40af);
      }

      :host([variant='secondary']) button {
        background: var(--ui-color-surface, #fff);
        border-color: var(--ui-color-border-strong, #cbd5e1);
        color: var(--ui-color-text, #0f172a);
      }

      :host([variant='secondary']) button:hover:not(:disabled) {
        background: var(--ui-color-surface-muted, #f8fafc);
        border-color: var(--ui-color-border-strong, #cbd5e1);
      }

      :host([variant='secondary']) button:active:not(:disabled) {
        background: var(--ui-color-neutral-soft, #f1f5f9);
      }

      :host([variant='ghost']) button {
        background: transparent;
        color: var(--ui-color-primary, #2563eb);
      }

      :host([variant='ghost']) button:hover:not(:disabled) {
        background: var(--ui-color-primary-soft, #eff6ff);
      }

      :host([variant='ghost']) button:active:not(:disabled) {
        background: var(--ui-color-primary-soft-hover, #dbeafe);
      }

      :host([variant='danger']) button {
        background: var(--ui-color-danger, #dc2626);
        color: var(--ui-color-danger-on, #fff);
        box-shadow: var(--ui-shadow-xs, none);
      }

      :host([variant='danger']) button:hover:not(:disabled) {
        background: var(--ui-color-danger-hover, #b91c1c);
      }

      :host([variant='danger']) button:active:not(:disabled) {
        background: var(--ui-color-danger-active, #991b1b);
      }

      button:disabled {
        cursor: not-allowed;
        box-shadow: none;
      }

      :host([variant='primary']) button:disabled,
      :host([variant='danger']) button:disabled {
        background: var(--ui-color-neutral-disabled, #cbd5e1);
        color: var(--ui-color-neutral-on, #fff);
        opacity: 0.75;
      }

      :host([variant='secondary']) button:disabled,
      :host([variant='ghost']) button:disabled {
        background: transparent;
        border-color: var(--ui-color-border, #e2e8f0);
        color: var(--ui-color-text-subtle, #64748b);
        opacity: 0.7;
      }

      :host([loading]) button {
        cursor: progress;
      }

      ::slotted(svg) {
        inline-size: 1em;
        block-size: 1em;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
      }

      .spinner {
        inline-size: 1em;
        block-size: 1em;
        border: 2px solid currentColor;
        border-inline-end-color: transparent;
        border-radius: var(--ui-radius-full, 9999px);
        animation: ui-button-spin 0.7s linear infinite;
        flex: none;
      }

      @keyframes ui-button-spin {
        to {
          transform: rotate(360deg);
        }
      }

      @media (pointer: coarse) {
        button {
          min-block-size: 2.75rem;
        }

        :host([size='sm']) button {
          min-block-size: 2.5rem;
        }
      }
    `,
  ];

  /** Visual intent. */
  @property({ reflect: true }) variant: ButtonVariant = 'primary';
  /** Control size. */
  @property({ reflect: true }) size: ButtonSize = 'md';
  /** Shows a spinner and blocks activation. */
  @property({ type: Boolean, reflect: true }) loading = false;
  /** Disables the native button. */
  @property({ type: Boolean, reflect: true }) disabled = false;
  /** Native button type. */
  @property({ reflect: true }) type: 'button' | 'submit' | 'reset' = 'button';
  /** Stretches the button to its container width. */
  @property({ type: Boolean, reflect: true, attribute: 'full-width' }) fullWidth = false;

  override render() {
    const busy = this.loading;
    return html`
      <button
        part="button"
        type=${this.type}
        ?disabled=${this.disabled}
        aria-busy=${busy ? 'true' : nothing}
        aria-disabled=${this.disabled || busy ? 'true' : nothing}
        @pointerdown=${this.handlePointerDown}
        @click=${this.handleClick}
      >
        <span class="ripple-host" part="ripple-host" aria-hidden="true"></span>
        ${busy
          ? html`<span class="spinner" part="spinner" aria-hidden="true"></span>
              <span class="sr-only">${this.t('button.loading')}</span>`
          : html`<slot name="icon-start"></slot>`}
        <span part="label"><slot></slot></span>
        ${busy ? nothing : html`<slot name="icon-end"></slot>`}
      </button>
    `;
  }

  override focus(options?: FocusOptions) {
    this.shadowRoot?.querySelector('button')?.focus(options);
  }

  private handlePointerDown(event: PointerEvent) {
    if (this.disabled || this.loading || event.button !== 0) return;
    this.spawnRipple(event);
  }

  private handleClick(event: MouseEvent) {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (event.detail === 0) this.spawnRipple();
  }

  private spawnRipple(event?: MouseEvent) {
    const host = this.renderRoot.querySelector<HTMLElement>('.ripple-host');
    const button = this.renderRoot.querySelector('button');
    if (!host || !button) return;
    const rect = button.getBoundingClientRect();
    const fromPointer = Boolean(event && event.detail !== 0);
    const x = fromPointer ? event!.clientX - rect.left : rect.width / 2;
    const y = fromPointer ? event!.clientY - rect.top : rect.height / 2;
    const size = Math.max(rect.width, rect.height) * 2.2;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.setAttribute('part', 'ripple');
    ripple.style.setProperty('--ripple-x', `${x}px`);
    ripple.style.setProperty('--ripple-y', `${y}px`);
    ripple.style.setProperty('--ripple-size', `${size}px`);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    host.appendChild(ripple);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-button': UiButton;
  }
}
