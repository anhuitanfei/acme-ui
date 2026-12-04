import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface MenuItem {
  id?: string;
  label?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  separator?: boolean;
}

@customElement('d-context-menu')
export class DContextMenu extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: contents;
      }
      :host(:not([open])) .menu {
        display: none;
      }
      .menu {
        position: fixed;
        z-index: var(--ui-z-popover);
        width: 216px;
        padding: var(--ui-space-1);
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: menu-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes menu-in {
        from {
          opacity: 0;
          transform: scale(0.98);
        }
      }
      .item {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 13px;
        text-align: left;
        color: var(--ui-color-text);
      }
      .item:hover:not(:disabled),
      .item:focus-visible {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        outline: none;
      }
      .item.danger {
        color: var(--ui-color-danger);
      }
      .item.danger:hover {
        background: color-mix(in srgb, var(--ui-color-danger) 8%, transparent);
      }
      .item:disabled {
        opacity: 0.4;
      }
      .shortcut {
        margin-left: auto;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        letter-spacing: 0.02em;
      }
      .sep {
        height: 1px;
        margin: 4px 8px;
        background: var(--ui-color-border-subtle);
      }
    `,
  ];

  @property({ attribute: false }) items: MenuItem[] = [];
  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: Number }) x = 0;
  @property({ type: Number }) y = 0;

  private onDocument = (event: PointerEvent) => {
    if (!event.composedPath().includes(this)) this.close();
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        document.addEventListener('pointerdown', this.onDocument);
        requestAnimationFrame(() => this.renderRoot.querySelector<HTMLElement>('.item')?.focus());
      } else {
        document.removeEventListener('pointerdown', this.onDocument);
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onDocument);
  }

  private close = () => {
    this.open = false;
    this.emit('d-close', {});
  };

  private choose(item: MenuItem) {
    if (!item.id || item.disabled) return;
    this.emit('d-select', { id: item.id, item });
    this.close();
  }

  private onKey(event: KeyboardEvent) {
    const nodes = [...this.renderRoot.querySelectorAll<HTMLElement>('.item:not(:disabled)')];
    const index = nodes.indexOf(document.activeElement as HTMLElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      nodes[(index + 1) % nodes.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      nodes[(index - 1 + nodes.length) % nodes.length]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  }

  override render() {
    const width = 216;
    const height = Math.min(360, this.items.length * 32 + 8);
    const x = typeof window === 'undefined' ? this.x : Math.min(this.x, window.innerWidth - width - 8);
    const y = typeof window === 'undefined' ? this.y : Math.min(this.y, window.innerHeight - height - 8);
    return html`
      <div
        class="menu"
        part="menu"
        role="menu"
        tabindex="-1"
        style=${`left:${Math.max(8, x)}px;top:${Math.max(8, y)}px`}
        @keydown=${this.onKey}
      >
        ${this.items.map((item) =>
          item.separator
            ? html`<div class="sep" role="separator"></div>`
            : html`<button
                class=${`item ${item.danger ? 'danger' : ''}`}
                type="button"
                role="menuitem"
                ?disabled=${item.disabled}
                @click=${() => this.choose(item)}
              >
                <span>${item.label}</span>
                ${item.shortcut ? html`<span class="shortcut">${item.shortcut}</span>` : nothing}
              </button>`,
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-context-menu': DContextMenu;
  }
}
