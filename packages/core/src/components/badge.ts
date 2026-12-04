import { html, css } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
export type BadgeSize = 'sm' | 'md';

/** `<ui-badge>` — compact status label. */
@customElement('ui-badge')
export class UiBadge extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: var(--ui-space-1, 4px);
        padding: 0.125rem var(--ui-space-2, 8px);
        border: 1px solid transparent;
        border-radius: var(--ui-radius-full, 9999px);
        font-size: var(--ui-text-xs, 0.75rem);
        font-weight: var(--ui-font-weight-medium, 500);
        line-height: 1.5;
        white-space: nowrap;
      }

      :host([size='md']) .badge {
        padding: 0.25rem var(--ui-space-3, 12px);
        font-size: var(--ui-text-sm, 0.875rem);
      }

      .dot {
        inline-size: 0.5em;
        block-size: 0.5em;
        border-radius: 50%;
        background: currentColor;
        flex: none;
      }

      :host([variant='neutral']) .badge {
        background: var(--ui-color-neutral-soft, #f1f5f9);
        color: var(--ui-color-text-muted, #475569);
      }

      :host([variant='primary']) .badge {
        background: var(--ui-color-primary-soft, #eff6ff);
        color: var(--ui-color-primary, #2563eb);
      }

      :host([variant='success']) .badge {
        background: var(--ui-color-success-soft, #ecfdf5);
        color: var(--ui-color-success-hover, #047857);
      }

      :host([variant='warning']) .badge {
        background: var(--ui-color-warning-soft, #fffbeb);
        color: var(--ui-color-warning-hover, #b45309);
      }

      :host([variant='danger']) .badge {
        background: var(--ui-color-danger-soft, #fef2f2);
        color: var(--ui-color-danger-hover, #b91c1c);
      }
    `,
  ];

  @property({ reflect: true }) variant: BadgeVariant = 'neutral';
  @property({ reflect: true }) size: BadgeSize = 'sm';
  /** Renders a leading status dot. */
  @property({ type: Boolean, reflect: true }) dot = false;

  override render() {
    return html`
      <span class="badge" part="badge">
        ${this.dot ? html`<span class="dot" part="dot" aria-hidden="true"></span>` : null}
        <slot></slot>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-badge': UiBadge;
  }
}
