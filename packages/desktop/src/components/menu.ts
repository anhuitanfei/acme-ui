import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface MenuEntry {
  id: string;
  label: string;
  icon?: string;
  badge?: string;
  disabled?: boolean;
  children?: MenuEntry[];
}

interface FlatMenu {
  item: MenuEntry;
  depth: number;
  parent?: string;
}

const ICONS: Record<string, string> = {
  home: '<path d="M3.5 10.5 12 3.5l8.5 7"></path><path d="M5.5 9.5V20h13V9.5"></path>',
  folder: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"></path>',
  users: '<circle cx="9" cy="8.5" r="3"></circle><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5"></path><path d="M16 6.2a3 3 0 0 1 0 5.6M17.5 14.8c2 .5 3.2 1.9 3.5 4.2"></path>',
  chart: '<path d="M4 20V10M10 20V5M16 20v-7M22 20H2"></path>',
  settings: '<circle cx="12" cy="12" r="3"></circle><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"></path>',
  help: '<circle cx="12" cy="12" r="9"></circle><path d="M9.7 9.2a2.4 2.4 0 0 1 4.7.6c0 1.6-2.4 1.8-2.4 3.4"></path><path d="M12 17.2h.01"></path>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"></rect><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"></rect><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"></rect><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"></rect>',
};

const icon = (name?: string) => {
  const path = name ? ICONS[name] : undefined;
  return path
    ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`
    : '<span class="dot"></span>';
};

@customElement('d-menu')
export class DMenu extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        width: var(--menu-width, 220px);
      }
      .menu {
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding: 6px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 32px;
        padding: 0 8px;
        padding-left: calc(8px + var(--depth, 0) * 16px);
        border-radius: 7px;
        font-size: 13px;
        color: var(--ui-color-text-muted);
        text-align: left;
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .row:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 4.5%, transparent);
        color: var(--ui-color-text);
      }
      .row[aria-current='page'] {
        background: color-mix(in srgb, var(--ui-color-primary) 8%, transparent);
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .row:disabled {
        opacity: 0.4;
      }
      .row:focus-visible {
        outline-offset: -2px;
      }
      .icon {
        display: inline-flex;
        flex: none;
        color: currentColor;
        opacity: 0.9;
      }
      .icon .dot {
        width: 5px;
        height: 5px;
        border-radius: var(--ui-radius-full);
        background: currentColor;
        opacity: 0.5;
      }
      .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .badge {
        flex: none;
        min-width: 17px;
        height: 17px;
        padding: 0 5px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-primary) 12%, transparent);
        color: var(--ui-color-primary);
        font-size: 9px;
        font-weight: 600;
        line-height: 17px;
        text-align: center;
      }
      .chevron {
        flex: none;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .row[aria-expanded='true'] .chevron {
        transform: rotate(90deg);
      }
      :host([collapsed]) {
        width: 52px;
      }
      :host([collapsed]) .row {
        justify-content: center;
        padding-left: 0;
      }
      :host([collapsed]) .label,
      :host([collapsed]) .badge,
      :host([collapsed]) .chevron {
        display: none;
      }
    `,
  ];

  @property({ attribute: false }) items: MenuEntry[] = [];
  @property({ attribute: 'selected-key' }) selectedKey = '';
  @property({ attribute: false }) openKeys: string[] = [];
  @property({ type: Boolean, reflect: true }) collapsed = false;

  @state() private open = new Set<string>();

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('openKeys')) this.open = new Set(this.openKeys);
  }

  private flatten(): FlatMenu[] {
    const rows: FlatMenu[] = [];
    const walk = (items: MenuEntry[], depth: number, parent?: string) => {
      items.forEach((item) => {
        rows.push({ item, depth, parent });
        if (item.children?.length && this.open.has(item.id)) walk(item.children, depth + 1, item.id);
      });
    };
    walk(this.items, 0);
    return rows;
  }

  private toggle(item: MenuEntry) {
    if (item.disabled) return;
    if (item.children?.length) {
      const next = new Set(this.open);
      if (next.has(item.id)) next.delete(item.id);
      else next.add(item.id);
      this.open = next;
      this.openKeys = [...next];
      this.emit('d-open', { openKeys: this.openKeys });
      return;
    }
    this.selectedKey = item.id;
    this.emit('d-select', { id: item.id, item });
  }

  private focusRow(id: string) {
    requestAnimationFrame(() => this.renderRoot.querySelector<HTMLElement>(`.row[data-id="${id}"]`)?.focus());
  }

  private onKey(event: KeyboardEvent, rows: FlatMenu[], index: number) {
    const row = rows[index];
    if (!row) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.max(0, Math.min(rows.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)));
      this.focusRow(rows[next].item.id);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      this.focusRow(rows[event.key === 'Home' ? 0 : rows.length - 1].item.id);
    } else if (event.key === 'ArrowRight') {
      if (row.item.children?.length) {
        event.preventDefault();
        if (!this.open.has(row.item.id)) this.toggle(row.item);
        else this.focusRow(row.item.children[0].id);
      }
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (row.item.children?.length && this.open.has(row.item.id)) this.toggle(row.item);
      else if (row.parent) this.focusRow(row.parent);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.toggle(row.item);
    }
  }

  override render() {
    const rows = this.flatten();
    return html`
      <div class="menu" role="menu" part="menu">
        ${rows.map(({ item, depth }, index) => {
          const expanded = Boolean(item.children?.length && this.open.has(item.id));
          return html`<button
            class="row"
            type="button"
            role="menuitem"
            data-id=${item.id}
            style=${`--depth:${depth}`}
            aria-current=${this.selectedKey === item.id ? 'page' : nothing}
            aria-expanded=${item.children?.length ? (expanded ? 'true' : 'false') : nothing}
            ?disabled=${item.disabled}
            tabindex=${index === 0 ? 0 : -1}
            @click=${() => this.toggle(item)}
            @keydown=${(event: KeyboardEvent) => this.onKey(event, rows, index)}
          >
            <span class="icon" .innerHTML=${icon(item.icon)}></span>
            <span class="label">${item.label}</span>
            ${item.badge ? html`<span class="badge">${item.badge}</span>` : nothing}
            ${item.children?.length
              ? html`<span class="chevron">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg>
                </span>`
              : nothing}
          </button>`;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-menu': DMenu;
  }
}
