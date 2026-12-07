import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-popconfirm')
export class DPopconfirm extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
      }
      .trigger {
        display: inline-flex;
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        left: 50%;
        width: 248px;
        padding: 12px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        transform: translateX(-50%);
        animation: pop-in var(--ui-duration-base) var(--ui-ease-spring);
      }
      .panel[data-placement='bottom'] {
        top: calc(100% + 8px);
        transform-origin: top center;
      }
      .panel[data-placement='top'] {
        bottom: calc(100% + 8px);
        transform-origin: bottom center;
      }
      .panel[data-placement='left'] {
        left: auto;
        right: calc(100% + 8px);
        top: 50%;
        transform: translateY(-50%);
        transform-origin: right center;
      }
      .panel[data-placement='right'] {
        left: calc(100% + 8px);
        top: 50%;
        transform: translateY(-50%);
        transform-origin: left center;
      }
      @keyframes pop-in {
        from {
          opacity: 0;
          transform: translateX(-50%) translateY(-3px) scale(0.97);
        }
      }
      .panel[data-placement='top'] {
        animation-name: pop-in-top;
      }
      @keyframes pop-in-top {
        from {
          opacity: 0;
          transform: translateX(-50%) translateY(3px) scale(0.97);
        }
      }
      .title {
        display: flex;
        align-items: center;
        gap: 7px;
        font-size: 13px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .glyph {
        display: inline-flex;
        color: var(--ui-color-warning);
      }
      :host([danger]) .glyph {
        color: var(--ui-color-danger);
      }
      .desc {
        margin: 4px 0 0;
        font-size: 12px;
        line-height: 1.5;
        color: var(--ui-color-text-muted);
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 6px;
        margin-top: 12px;
      }
      .actions button {
        height: 28px;
        padding: 0 11px;
        border-radius: var(--ui-radius-control);
        font-size: 12px;
        border: 1px solid var(--ui-color-border);
        color: var(--ui-color-text);
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .actions button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        border-color: var(--ui-color-border-strong);
      }
      .actions button.primary {
        border-color: transparent;
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      .actions button.primary:hover {
        background: color-mix(in srgb, var(--ui-color-primary) 88%, var(--ui-color-text));
      }
      :host([danger]) .actions button.primary {
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `,
  ];

  @property() title = 'Are you sure?';
  @property() description = '';
  @property({ attribute: 'confirm-text' }) confirmText = 'Confirm';
  @property({ attribute: 'cancel-text' }) cancelText = 'Cancel';
  @property({ reflect: true }) placement: 'top' | 'bottom' | 'left' | 'right' = 'bottom';
  @property({ type: Boolean, reflect: true }) danger = false;
  @property({ type: Boolean, reflect: true }) open = false;

  @state() private shown = false;

  private onDocumentPointer = (event: PointerEvent) => {
    if (!event.composedPath().includes(this)) this.close();
  };

  private onDocumentKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.shown) this.close();
  };

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onDocumentPointer);
    document.removeEventListener('keydown', this.onDocumentKey);
  }

  private show() {
    if (this.shown) return;
    this.shown = true;
    this.open = true;
    document.addEventListener('pointerdown', this.onDocumentPointer);
    document.addEventListener('keydown', this.onDocumentKey);
    requestAnimationFrame(() => this.renderRoot.querySelector<HTMLElement>('.actions button.primary')?.focus());
  }

  private close() {
    if (!this.shown) return;
    this.shown = false;
    this.open = false;
    document.removeEventListener('pointerdown', this.onDocumentPointer);
    document.removeEventListener('keydown', this.onDocumentKey);
  }

  private confirm() {
    this.emit('d-confirm', {});
    this.close();
  }

  private cancel() {
    this.emit('d-cancel', {});
    this.close();
  }

  override render() {
    return html`
      <span class="trigger" @click=${this.show}><slot></slot></span>
      ${this.shown
        ? html`<div class="panel" role="alertdialog" aria-label=${this.title} data-placement=${this.placement} part="panel">
            <span class="title">
              <span class="glyph">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 21 20H3z"></path><path d="M12 9.5v4.5M12 17.2h.01"></path></svg>
              </span>
              ${this.title}
            </span>
            ${this.description ? html`<p class="desc">${this.description}</p>` : nothing}
            <div class="actions">
              <button type="button" @click=${this.cancel}>${this.cancelText}</button>
              <button class="primary" type="button" @click=${this.confirm}>${this.confirmText}</button>
            </div>
          </div>`
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-popconfirm': DPopconfirm;
  }
}
