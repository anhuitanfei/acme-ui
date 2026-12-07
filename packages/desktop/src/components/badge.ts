import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-badge')
export class DBadge extends DesktopElement {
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
        gap: 5px;
        height: 19px;
        padding: 0 7px;
        border-radius: 6px;
        border: 1px solid transparent;
        font-size: 11px;
        line-height: 1;
        font-weight: 500;
        white-space: nowrap;
      }
      .dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: currentColor;
      }
      .neutral {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text-muted);
      }
      .info {
        background: var(--ui-color-info-soft);
        color: var(--ui-color-info);
      }
      .violet {
        background: var(--ui-color-accent-violet-soft);
        color: var(--ui-color-accent-violet);
      }
      .mint {
        background: var(--ui-color-accent-mint-soft);
        color: var(--ui-color-accent-mint);
      }
      .sky {
        background: var(--ui-color-accent-sky-soft);
        color: var(--ui-color-accent-sky);
      }
      .lemon {
        background: var(--ui-color-accent-lemon-soft);
        color: var(--ui-color-accent-lemon);
      }
      .pink {
        background: var(--ui-color-accent-pink-soft);
        color: color-mix(in srgb, var(--ui-color-accent-pink) 80%, var(--ui-color-text));
      }
      .success {
        background: color-mix(in srgb, var(--ui-color-success) 12%, transparent);
        color: color-mix(in srgb, var(--ui-color-success) 80%, var(--ui-color-text));
      }
      .warning {
        background: color-mix(in srgb, var(--ui-color-warning) 14%, transparent);
        color: color-mix(in srgb, var(--ui-color-warning) 80%, var(--ui-color-text));
      }
      .danger {
        background: color-mix(in srgb, var(--ui-color-danger) 11%, transparent);
        color: color-mix(in srgb, var(--ui-color-danger) 80%, var(--ui-color-text));
      }
      :host([variant='solid']) .neutral {
        background: var(--ui-color-neutral);
        color: var(--ui-color-neutral-on);
      }
      :host([variant='solid']) .info {
        background: var(--ui-color-info);
        color: var(--ui-color-info-on);
      }
      :host([variant='solid']) .violet {
        background: var(--ui-color-accent-violet);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .mint {
        background: var(--ui-color-accent-mint);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .sky {
        background: var(--ui-color-accent-sky);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .lemon {
        background: var(--ui-color-accent-lemon);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .pink {
        background: var(--ui-color-accent-pink);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .success {
        background: var(--ui-color-success);
        color: var(--ui-color-success-on);
      }
      :host([variant='solid']) .warning {
        background: var(--ui-color-warning);
        color: var(--ui-color-warning-on);
      }
      :host([variant='solid']) .danger {
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
      }
      :host([variant='outline']) .badge {
        background: transparent;
        border-color: var(--ui-color-border);
        color: var(--ui-color-text-muted);
      }
    `,
  ];

  @property() tone:
    | 'neutral'
    | 'info'
    | 'success'
    | 'warning'
    | 'danger'
    | 'violet'
    | 'mint'
    | 'sky'
    | 'lemon'
    | 'pink' = 'neutral';
  @property({ reflect: true }) variant: 'soft' | 'solid' | 'outline' = 'soft';
  @property({ type: Boolean }) dot = false;

  override render() {
    return html`<span class=${`badge ${this.tone}`} part="badge">
      ${this.dot ? html`<span class="dot" aria-hidden="true"></span>` : nothing}
      <slot></slot>
    </span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-badge': DBadge;
  }
}
