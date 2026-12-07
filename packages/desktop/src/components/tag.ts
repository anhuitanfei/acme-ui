import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-tag')
export class DTag extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        max-width: 100%;
        vertical-align: middle;
      }
      .tag {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 22px;
        padding: 0 7px;
        max-width: 100%;
        border: 1px solid var(--tag-border, transparent);
        border-radius: 6px;
        background: var(--tag-bg, var(--ui-color-neutral-soft));
        color: var(--tag-fg, var(--ui-color-text));
        font-size: 11px;
        line-height: 1;
        font-weight: 500;
        white-space: nowrap;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      :host([size='md']) .tag {
        height: 26px;
        padding: 0 9px;
        font-size: 12px;
        border-radius: 7px;
      }
      :host([round]) .tag {
        border-radius: var(--ui-radius-full);
        padding-inline: 9px;
      }
      :host([bordered]) .tag {
        border-color: var(--tag-border, var(--ui-color-border));
      }
      .label {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dot {
        width: 5px;
        height: 5px;
        flex: none;
        border-radius: 50%;
        background: currentColor;
      }
      .close {
        display: grid;
        place-items: center;
        width: 14px;
        height: 14px;
        margin-right: -3px;
        padding: 0;
        border-radius: 3px;
        color: currentColor;
        opacity: 0.6;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .close:hover {
        opacity: 1;
        background: color-mix(in srgb, currentColor 16%, transparent);
      }
      .close:active {
        transform: scale(0.9);
      }
      .close:focus-visible {
        outline-offset: 1px;
      }
      .close svg {
        width: 9px;
        height: 9px;
      }
      :host([tone='primary']) .tag {
        --tag-bg: var(--ui-color-primary-soft);
        --tag-fg: var(--ui-color-primary);
        --tag-border: var(--ui-color-primary-border);
      }
      :host([tone='success']) .tag {
        --tag-bg: var(--ui-color-success-soft);
        --tag-fg: color-mix(in srgb, var(--ui-color-success) 80%, var(--ui-color-text));
        --tag-border: var(--ui-color-success-border);
      }
      :host([tone='warning']) .tag {
        --tag-bg: var(--ui-color-warning-soft);
        --tag-fg: color-mix(in srgb, var(--ui-color-warning) 72%, var(--ui-color-text));
        --tag-border: var(--ui-color-warning-border);
      }
      :host([tone='danger']) .tag {
        --tag-bg: var(--ui-color-danger-soft);
        --tag-fg: var(--ui-color-danger);
        --tag-border: var(--ui-color-danger-border);
      }
      :host([tone='info']) .tag {
        --tag-bg: var(--ui-color-info-soft);
        --tag-fg: var(--ui-color-info);
        --tag-border: var(--ui-color-info-border);
      }
      :host([tone='default']) .tag {
        --tag-bg: var(--ui-color-surface-muted);
        --tag-fg: var(--ui-color-text-muted);
        --tag-border: var(--ui-color-border);
      }
      :host([disabled]) .tag {
        opacity: 0.45;
        pointer-events: none;
      }
    `,
  ];

  @property({ type: String, reflect: true }) tone:
    | 'default'
    | 'primary'
    | 'success'
    | 'warning'
    | 'danger'
    | 'info' = 'default';
  @property({ type: String, reflect: true }) size: 'sm' | 'md' = 'sm';
  @property({ type: Boolean, reflect: true }) closable = false;
  @property({ type: Boolean, reflect: true }) round = false;
  @property({ type: Boolean, reflect: true }) bordered = false;
  @property({ type: Boolean, reflect: true }) dot = false;
  @property({ type: Boolean, reflect: true }) disabled = false;

  private close(): void {
    if (this.disabled) return;
    const event = new CustomEvent('d-close', {
      detail: { id: this.id, tone: this.tone },
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    if (this.dispatchEvent(event)) this.remove();
  }

  override render() {
    return html`
      <span class="tag" aria-disabled=${this.disabled ? 'true' : nothing}>
        ${this.dot ? html`<span class="dot" aria-hidden="true"></span>` : nothing}
        <span class="label"><slot></slot></span>
        ${this.closable
          ? html`
              <button type="button" class="close" aria-label="Remove tag" ?disabled=${this.disabled} @click=${this.close}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            `
          : nothing}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-tag': DTag;
  }
}
