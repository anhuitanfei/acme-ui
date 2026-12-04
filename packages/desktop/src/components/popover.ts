import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-popover')
export class DPopover extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
        vertical-align: middle;
      }
      .trigger {
        display: inline-flex;
        align-items: center;
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        min-width: 200px;
        padding: var(--ui-space-3);
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-overlay);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        opacity: 0;
        visibility: hidden;
        transform: scale(0.98);
        transform-origin: var(--d-popover-origin, top center);
        transition:
          opacity var(--ui-duration-popover) var(--ui-ease-standard),
          transform var(--ui-duration-popover) var(--ui-ease-standard),
          visibility 0s linear var(--ui-duration-popover);
        pointer-events: none;
      }
      :host([open]) .panel {
        opacity: 1;
        visibility: visible;
        transform: scale(1);
        pointer-events: auto;
        transition-delay: 0s;
      }
      :host([placement='bottom']) .panel {
        top: calc(100% + var(--ui-space-2));
        left: 50%;
        translate: -50% 0;
        --d-popover-origin: top center;
      }
      :host([placement='top']) .panel {
        bottom: calc(100% + var(--ui-space-2));
        left: 50%;
        translate: -50% 0;
        --d-popover-origin: bottom center;
      }
      :host([placement='right']) .panel {
        left: calc(100% + var(--ui-space-2));
        top: 0;
        --d-popover-origin: left center;
      }
      :host([placement='left']) .panel {
        right: calc(100% + var(--ui-space-2));
        top: 0;
        --d-popover-origin: right center;
      }
      .title {
        font-size: 12px;
        line-height: 17px;
        font-weight: 600;
        color: var(--ui-color-text);
        margin-bottom: 4px;
      }
      .body {
        font-size: 12px;
        line-height: 18px;
        color: var(--ui-color-text-muted);
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ reflect: true }) placement: 'top' | 'bottom' | 'left' | 'right' = 'bottom';
  @property() title = '';
  @property() label = '';

  private onDocPointer = (event: PointerEvent) => {
    if (!this.open) return;
    if (!event.composedPath().includes(this)) this.close();
  };

  private onDocKey = (event: KeyboardEvent) => {
    if (!this.open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        document.addEventListener('pointerdown', this.onDocPointer, true);
        document.addEventListener('keydown', this.onDocKey);
      } else {
        document.removeEventListener('pointerdown', this.onDocPointer, true);
        document.removeEventListener('keydown', this.onDocKey);
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onDocPointer, true);
    document.removeEventListener('keydown', this.onDocKey);
  }

  private close = () => {
    if (!this.open) return;
    this.open = false;
    this.emit('d-open-change', { open: false });
  };

  private toggle = () => {
    this.open = !this.open;
    this.emit('d-open-change', { open: this.open });
  };

  private onFocusOut = (event: FocusEvent) => {
    if (!this.open) return;
    const next = event.relatedTarget as Node | null;
    if (!next || !this.contains(next)) this.close();
  };

  override render() {
    return html`
      <span class="trigger" @click=${this.toggle} @focusout=${this.onFocusOut}>
        <slot name="trigger"></slot>
      </span>
      <div class="panel" part="panel" role="dialog" aria-label=${this.label || this.title || 'Popover'}>
        ${this.title ? html`<div class="title">${this.title}</div>` : nothing}
        <div class="body"><slot></slot></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-popover': DPopover;
  }
}
