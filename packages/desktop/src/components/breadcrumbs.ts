import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface BreadcrumbItem {
  id?: string;
  label: string;
  href?: string;
  icon?: string;
}

@customElement('d-breadcrumbs')
export class DBreadcrumbs extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      ol {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 2px;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 13px;
        line-height: 20px;
      }
      li {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        min-width: 0;
      }
      a,
      .current {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 220px;
        padding: 3px 6px;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-color-text-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition:
          color var(--ui-duration-hover) var(--ui-ease-standard),
          background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      a:hover {
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .current {
        color: var(--ui-color-text);
        font-weight: 500;
        max-width: 280px;
      }
      .sep {
        display: inline-flex;
        color: var(--ui-color-text-subtle);
        opacity: 0.7;
      }
      svg {
        flex: none;
      }
      :host {
        position: relative;
      }
      .ellipsis {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 22px;
        height: 22px;
        padding: 0 5px;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-color-text-muted);
        font-size: 13px;
        line-height: 1;
      }
      .ellipsis:hover,
      .ellipsis[aria-expanded='true'] {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text);
      }
      .collapse {
        position: relative;
      }
      .menu {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: var(--ui-z-dropdown);
        min-width: 150px;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-overlay);
      }
      .menu button {
        display: block;
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        color: var(--ui-color-text);
        font-size: 12px;
        text-align: left;
      }
      .menu button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
    `,
  ];

  @property({ attribute: false }) items: BreadcrumbItem[] = [];
  @property({ type: Number, attribute: 'max-items' }) maxItems = 0;

  @state() private expanded = false;

  private renderLink(item: BreadcrumbItem, last: boolean) {
    const content = html`
      ${item.icon
        ? html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${item.icon}"></path></svg>`
        : ''}
      <span>${item.label}</span>
    `;
    return last
      ? html`<span class="current" aria-current="page">${content}</span>`
      : html`<a href=${item.href ?? '#'} @click=${(event: MouseEvent) => {
          if (!item.href) event.preventDefault();
          this.emit('d-navigate', { id: item.id, label: item.label });
        }}>${content}</a>`;
  }

  private separator() {
    return html`<span class="sep" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m9 5 7 7-7 7"></path></svg>
    </span>`;
  }

  private navigate(item: BreadcrumbItem) {
    this.expanded = false;
    this.emit('d-navigate', { id: item.id, label: item.label });
  }

  override render() {
    const collapse = this.maxItems >= 3 && this.items.length > this.maxItems;
    const head = collapse ? this.items.slice(0, 1) : this.items;
    const hidden = collapse ? this.items.slice(1, this.items.length - (this.maxItems - 2)) : [];
    const tail = collapse ? this.items.slice(this.items.length - (this.maxItems - 2)) : [];
    return html`
      <nav aria-label="Breadcrumb">
        <ol>
          ${head.map((item, index) => {
            const last = !collapse && index === this.items.length - 1;
            return html`<li>
              ${this.renderLink(item, last)}
              ${last ? '' : this.separator()}
            </li>`;
          })}
          ${collapse
            ? html`<li class="collapse">
                <button
                  type="button"
                  class="ellipsis"
                  aria-label="Show hidden breadcrumbs"
                  aria-expanded=${this.expanded ? 'true' : 'false'}
                  @click=${() => (this.expanded = !this.expanded)}
                >
                  …
                </button>
                ${this.separator()}
                ${this.expanded
                  ? html`<div class="menu" role="menu">
                      ${hidden.map(
                        (item) => html`<button type="button" role="menuitem" @click=${() => this.navigate(item)}>
                          ${item.label}
                        </button>`,
                      )}
                    </div>`
                  : nothing}
              </li>`
            : nothing}
          ${tail.map((item, index) => {
            const last = index === tail.length - 1;
            return html`<li>
              ${this.renderLink(item, last)}
              ${last ? '' : this.separator()}
            </li>`;
          })}
        </ol>
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-breadcrumbs': DBreadcrumbs;
  }
}
