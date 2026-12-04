import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface SidebarItem {
  id: string;
  label: string;
  icon?: string;
  badge?: string | number;
}

export interface SidebarSection {
  title?: string;
  items: SidebarItem[];
}

const iconPaths: Record<string, string> = {
  home: '<path d="M4 10.5 12 4l8 6.5V20H4z"></path><path d="M9.5 20v-6h5v6"></path>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"></rect><rect x="13" y="4" width="7" height="7" rx="2"></rect><rect x="4" y="13" width="7" height="7" rx="2"></rect><rect x="13" y="13" width="7" height="7" rx="2"></rect>',
  table: '<rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="M3 10h18M9 10v9"></path>',
  layers: '<path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z"></path><path d="m4 12 8 4.5 8-4.5"></path><path d="m4 16.5 8 4.5 8-4.5"></path>',
  chart: '<path d="M4 19V5"></path><path d="M4 19h16"></path><path d="M8 15v-4M12 15V8M16 15v-6"></path>',
  users: '<circle cx="9" cy="8" r="3"></circle><path d="M3.5 19a5.5 5.5 0 0 1 11 0"></path><path d="M16 6.2a3 3 0 0 1 0 5.6"></path><path d="M17.5 14.4A5.5 5.5 0 0 1 20.5 19"></path>',
  settings: '<circle cx="12" cy="12" r="3"></circle><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14.2 3h-4.4l-.4 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2l.4 2.7h4.4l.4-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2Z"></path>',
  command: '<path d="M9 9h6v6H9z"></path><path d="M9 9a3 3 0 1 0-3 3h3M15 9a3 3 0 1 1 3 3h-3M9 15a3 3 0 1 1-3-3h3M15 15a3 3 0 1 0 3-3h-3"></path>',
  inbox: '<path d="M4 13h4l1.5 3h5L16 13h4"></path><path d="M4 13 6.5 5h11L20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z"></path>',
};

@customElement('d-sidebar')
export class DSidebar extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        width: var(--ui-layout-desktop-sidebar);
        height: 100%;
        background: var(--ui-color-surface-muted);
        border-right: 1px solid var(--ui-color-border-subtle);
        transition: width var(--ui-duration-base) var(--ui-ease-standard);
        overflow: hidden;
      }
      :host([collapsed]) {
        width: var(--ui-layout-desktop-sidebar-collapsed);
      }
      .header {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        height: var(--ui-layout-desktop-toolbar);
        padding: 0 var(--ui-space-3) 0 var(--ui-space-4);
        flex: none;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        min-width: 0;
        flex: 1;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: -0.01em;
        white-space: nowrap;
      }
      .brand-slot {
        display: flex;
        align-items: center;
        min-width: 0;
        overflow: hidden;
      }
      :host([collapsed]) .brand-slot {
        justify-content: center;
      }
      .collapse {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 7px;
        color: var(--ui-color-text-subtle);
        flex: none;
      }
      .collapse:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text);
      }
      .collapse svg {
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      :host([collapsed]) .collapse svg {
        transform: rotate(180deg);
      }
      :host([collapsed]) .collapse {
        display: none;
      }
      .nav {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        padding: var(--ui-space-2) var(--ui-space-2) var(--ui-space-4);
        scrollbar-width: thin;
      }
      .section + .section {
        margin-top: var(--ui-space-2);
      }
      .section-title {
        padding: 12px 10px 6px;
        font-size: 11px;
        line-height: 1;
        font-weight: 500;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
        white-space: nowrap;
      }
      .item {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        height: 32px;
        padding: 0 10px;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-color-text-muted);
        font-size: 13px;
        text-align: left;
        white-space: nowrap;
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .item + .item {
        margin-top: 1px;
      }
      .item:hover {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
        color: var(--ui-color-text);
      }
      .item[aria-current='page'] {
        background: linear-gradient(
          90deg,
          color-mix(in srgb, var(--ui-color-primary) 14%, transparent),
          color-mix(in srgb, var(--ui-color-primary) 4%, transparent)
        );
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .item[aria-current='page']::before {
        content: '';
        position: absolute;
        left: 0;
        top: 8px;
        bottom: 8px;
        width: 2px;
        border-radius: 2px;
        background: var(--ui-color-gradient-brand);
      }
      .item svg {
        flex: none;
      }
      .label {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .badge {
        margin-left: auto;
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text-muted);
        font-size: 11px;
        line-height: 18px;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
      .footer {
        flex: none;
        padding: var(--ui-space-2);
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      :host([collapsed]) .section-title,
      :host([collapsed]) .label,
      :host([collapsed]) .badge {
        display: none;
      }
      :host([collapsed]) .item {
        justify-content: center;
        padding: 0;
      }
      :host([collapsed]) .header {
        padding: 0;
        justify-content: center;
      }
      :host([collapsed]) .brand {
        justify-content: center;
      }
    `,
  ];

  @property({ attribute: false }) sections: SidebarSection[] = [];
  @property() selected = '';
  @property({ type: Boolean, reflect: true }) collapsed = false;

  private toggle() {
    this.collapsed = !this.collapsed;
    this.emit('d-collapse', { collapsed: this.collapsed });
  }

  private navigate(id: string) {
    this.selected = id;
    this.emit('d-navigate', { id });
  }

  override render() {
    return html`
      <div class="header">
        <div class="brand"><slot name="brand"></slot><slot name="brand-text"></slot></div>
        <button class="collapse" type="button" aria-label="Collapse sidebar" @click=${this.toggle}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m14 6-6 6 6 6"></path>
          </svg>
        </button>
      </div>
      <nav class="nav" aria-label="Primary">
        ${this.sections.map(
          (section) => html`<div class="section">
            ${section.title ? html`<div class="section-title">${section.title}</div>` : nothing}
            ${section.items.map(
              (item) => html`<button
                class="item"
                type="button"
                title=${this.collapsed ? item.label : ''}
                aria-current=${this.selected === item.id ? 'page' : nothing}
                @click=${() => this.navigate(item.id)}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  ${unsafeSVG(iconPaths[item.icon ?? 'grid'] ?? iconPaths.grid)}
                </svg>
                <span class="label">${item.label}</span>
                ${item.badge !== undefined ? html`<span class="badge">${item.badge}</span>` : nothing}
              </button>`,
            )}
          </div>`,
        )}
      </nav>
      <div class="footer"><slot name="footer"></slot></div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-sidebar': DSidebar;
  }
}
