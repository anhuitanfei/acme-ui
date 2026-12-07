import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface DropdownItem {
  id?: string;
  label?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  separator?: boolean;
  checked?: boolean;
}

@customElement('d-dropdown')
export class DDropdown extends DesktopElement {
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
      }
      .menu {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: var(--ui-z-dropdown);
        min-width: 196px;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        opacity: 0;
        visibility: hidden;
        transform: scale(0.98);
        transform-origin: top left;
        transition:
          opacity var(--ui-duration-popover) var(--ui-ease-standard),
          transform var(--ui-duration-popover) var(--ui-ease-standard),
          visibility 0s linear var(--ui-duration-popover);
        pointer-events: none;
      }
      :host([open]) .menu {
        opacity: 1;
        visibility: visible;
        transform: scale(1);
        pointer-events: auto;
        transition-delay: 0s;
      }
      :host([align='end']) .menu {
        left: auto;
        right: 0;
        transform-origin: top right;
      }
      .item {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 30px;
        padding: 0 8px;
        border-radius: 7px;
        text-align: left;
        font-size: 13px;
        color: var(--ui-color-text);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .item:hover:not(:disabled),
      .item[data-active='true'] {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .item.danger {
        color: var(--ui-color-danger);
      }
      .item:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .item .check {
        width: 14px;
        height: 14px;
        flex: none;
        opacity: 0;
      }
      .item[data-checked='true'] .check {
        opacity: 1;
      }
      .item .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .item kbd {
        flex: none;
        font-family: var(--ui-font-sans);
        font-size: 10px;
        color: var(--ui-color-text-subtle);
        letter-spacing: 0.02em;
      }
      .sep {
        height: 1px;
        margin: 4px 6px;
        background: var(--ui-color-border-subtle);
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @state() private triggerIsNested = false;
  private nestedTrigger: HTMLElement | null = null;

  private focusTarget(element: Element): HTMLElement | null {
    if (element instanceof HTMLElement && element.matches('button, a[href], input, select, textarea, [tabindex]')) {
      return element;
    }
    return element.shadowRoot?.querySelector<HTMLElement>('button, a[href], input, select, textarea, [tabindex]') ?? null;
  }

  private onTriggerSlotChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    const target = slot.assignedElements({ flatten: true }).map((element) => this.focusTarget(element)).find(Boolean) ?? null;
    this.nestedTrigger = target;
    this.triggerIsNested = Boolean(target);
    if (target) {
      target.setAttribute('aria-haspopup', 'menu');
      target.setAttribute('aria-expanded', this.open ? 'true' : 'false');
    }
  };
  @property({ attribute: false }) items: DropdownItem[] = [];
  @property({ reflect: true }) align: 'start' | 'end' = 'start';
  @property() label = 'Menu';

  @state() private active = -1;

  private onDocPointer = (event: PointerEvent) => {
    if (this.open && !event.composedPath().includes(this)) this.close();
  };

  private onDocKey = (event: KeyboardEvent) => {
    if (this.open && event.key === 'Escape') {
      event.preventDefault();
      this.close(true);
    }
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.nestedTrigger) this.nestedTrigger.setAttribute('aria-expanded', this.open ? 'true' : 'false');
      if (this.open) {
        document.addEventListener('pointerdown', this.onDocPointer, true);
        document.addEventListener('keydown', this.onDocKey);
        this.active = this.items.findIndex((item) => !item.separator && !item.disabled);
        requestAnimationFrame(() => {
          this.renderRoot.querySelectorAll<HTMLElement>('.item')[Math.max(0, this.active)]?.focus();
        });
      } else {
        document.removeEventListener('pointerdown', this.onDocPointer, true);
        document.removeEventListener('keydown', this.onDocKey);
        this.active = -1;
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onDocPointer, true);
    document.removeEventListener('keydown', this.onDocKey);
  }

  private close(restoreFocus = false) {
    if (!this.open) return;
    this.open = false;
    this.emit('d-close', {});
    if (restoreFocus) (this.nestedTrigger ?? this.renderRoot.querySelector<HTMLElement>('[data-trigger]'))?.focus();
  }

  private choose(item: DropdownItem) {
    if (item.separator || item.disabled) return;
    this.emit('d-select', { id: item.id, item });
    this.close();
  }

  private move(delta: number) {
    const enabled = this.items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => !item.separator && !item.disabled);
    if (!enabled.length) return;
    const position = enabled.findIndex(({ index }) => index === this.active);
    const next = (position + delta + enabled.length) % enabled.length;
    this.active = enabled[next].index;
    const nodes = this.renderRoot.querySelectorAll<HTMLElement>('.item');
    nodes[this.active]?.focus();
  }

  private onMenuKey(event: KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.move(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.active = this.items.findIndex((item) => !item.separator && !item.disabled);
      this.renderRoot.querySelectorAll<HTMLElement>('.item')[this.active]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      const enabled = this.items.map((item, index) => ({ item, index })).filter(({ item }) => !item.separator && !item.disabled);
      this.active = enabled[enabled.length - 1]?.index ?? -1;
      this.renderRoot.querySelectorAll<HTMLElement>('.item')[this.active]?.focus();
    } else if (event.key === 'Tab') {
      this.close();
    }
  }

  override render() {
    return html`
      <span class="trigger" data-trigger role=${this.triggerIsNested ? nothing : 'button'} tabindex=${this.triggerIsNested ? nothing : '0'} aria-haspopup=${this.triggerIsNested ? nothing : 'menu'} aria-expanded=${this.triggerIsNested ? nothing : (this.open ? 'true' : 'false')} @click=${() => {
        this.open = !this.open;
        this.emit('d-open-change', { open: this.open });
      }} @keydown=${(event: KeyboardEvent) => {
        if (event.key === 'ArrowDown' || (!this.triggerIsNested && (event.key === 'Enter' || event.key === ' '))) {
          event.preventDefault();
          this.open = true;
        }
      }}>
        <slot name="trigger" @slotchange=${this.onTriggerSlotChange}></slot>
      </span>
      <div class="menu" part="menu" role="menu" aria-label=${this.label} @keydown=${this.onMenuKey}>
        ${this.items.map((item) =>
          item.separator
            ? html`<div class="sep" role="separator"></div>`
            : html`<button
                class=${`item ${item.danger ? 'danger' : ''}`}
                type="button"
                role="menuitem"
                data-checked=${item.checked ? 'true' : 'false'}
                ?disabled=${item.disabled}
                @pointerenter=${() => {
                  this.active = -1;
                }}
                @click=${() => this.choose(item)}
              >
                <svg class="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"></path></svg>
                <span class="label">${item.label}</span>
                ${item.shortcut ? html`<kbd>${item.shortcut}</kbd>` : nothing}
              </button>`,
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-dropdown': DDropdown;
  }
}
