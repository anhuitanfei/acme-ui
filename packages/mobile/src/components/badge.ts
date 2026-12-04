import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-badge')
export class MBadge extends MobileElement {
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
        justify-content: center;
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-system-red);
        color: var(--ui-color-danger-on);
        font-size: var(--ui-text-caption-2);
        line-height: var(--ui-leading-caption-2);
        letter-spacing: var(--ui-tracking-caption-2);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      :host([tone='info']) .badge {
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      :host([tone='neutral']) .badge {
        background: color-mix(in srgb, var(--ui-color-label) 10%, transparent);
        color: var(--ui-color-label-2);
      }
      :host([tone='success']) .badge {
        background: var(--ui-color-success);
        color: var(--ui-color-success-on);
      }
      :host([variant='dot']) .badge {
        width: 8px;
        min-width: 8px;
        height: 8px;
        padding: 0;
        font-size: 0;
      }
    `,
  ];

  @property({ reflect: true }) tone: 'danger' | 'info' | 'neutral' | 'success' = 'danger';
  @property({ reflect: true }) variant: 'text' | 'dot' = 'text';

  override render() {
    return html`<span class="badge" part="badge"><slot></slot></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-badge': MBadge;
  }
}
