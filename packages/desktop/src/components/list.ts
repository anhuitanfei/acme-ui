import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface ListAction {
  id: string;
  label: string;
  danger?: boolean;
}

export interface ListItem {
  id: string;
  title: string;
  description?: string;
  meta?: string;
  avatar?: string;
  actions?: ListAction[];
}

@customElement('d-list')
export class DList extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .card {
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
        overflow: hidden;
      }
      .row {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        min-height: var(--ui-layout-desktop-row);
        padding: 10px var(--ui-space-4);
        border-bottom: 1px solid var(--ui-color-separator);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .row:last-child {
        border-bottom: 0;
      }
      .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 2.5%, transparent);
      }
      .avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        flex: none;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-primary) 12%, var(--ui-color-surface));
        color: var(--ui-color-primary);
        font-size: 11px;
        font-weight: 600;
      }
      .body {
        flex: 1;
        min-width: 0;
      }
      .title {
        display: block;
        font-size: 13px;
        font-weight: 500;
        color: var(--ui-color-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .desc {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        color: var(--ui-color-text-muted);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .meta {
        flex: none;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .actions {
        display: flex;
        gap: 2px;
        flex: none;
        opacity: 0;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .row:hover .actions,
      .actions:focus-within {
        opacity: 1;
      }
      .actions button {
        height: 26px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 11px;
        color: var(--ui-color-text-muted);
      }
      .actions button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .actions button.danger {
        color: var(--ui-color-danger);
      }
      .actions button.danger:hover {
        background: color-mix(in srgb, var(--ui-color-danger) 9%, transparent);
      }
      .skeleton {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        padding: 14px var(--ui-space-4);
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .skeleton:last-child {
        border-bottom: 0;
      }
      .circle,
      .line {
        border-radius: 5px;
        background: linear-gradient(
          90deg,
          var(--ui-color-surface-muted),
          color-mix(in srgb, var(--ui-color-text) 6%, var(--ui-color-surface-muted)),
          var(--ui-color-surface-muted)
        );
        background-size: 200% 100%;
        animation: shimmer 1.4s var(--ui-ease-standard) infinite;
      }
      .circle {
        width: 30px;
        height: 30px;
        border-radius: var(--ui-radius-full);
      }
      .lines {
        flex: 1;
        display: grid;
        gap: 6px;
      }
      .line {
        height: 9px;
      }
      .line.short {
        width: 38%;
      }
      @keyframes shimmer {
        to {
          background-position: -200% 0;
        }
      }
      .empty {
        padding: 40px 16px;
        text-align: center;
        font-size: 13px;
        color: var(--ui-color-text-muted);
      }
      .more {
        display: flex;
        justify-content: center;
        padding: 10px;
        border-top: 1px solid var(--ui-color-separator);
      }
      .more button {
        height: 30px;
        padding: 0 14px;
        border-radius: var(--ui-radius-control);
        font-size: 12px;
        color: var(--ui-color-primary);
        background: color-mix(in srgb, var(--ui-color-primary) 7%, transparent);
      }
      .more button:hover {
        background: color-mix(in srgb, var(--ui-color-primary) 12%, transparent);
      }
      .more button:disabled {
        opacity: 0.5;
      }
      @media (prefers-reduced-motion: reduce) {
        .circle,
        .line {
          animation: none;
        }
      }
    `,
  ];

  @property({ attribute: false }) items: ListItem[] = [];
  @property({ type: Boolean, reflect: true }) loading = false;
  @property({ type: Boolean, reflect: true }) loadable = false;
  @property({ attribute: 'load-text' }) loadText = 'Load more';
  @property({ attribute: 'empty-text' }) emptyText = 'No items yet';
  @property({ type: Boolean, attribute: 'loading-more' }) loadingMore = false;

  private initials(name: string) {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.slice(0, 1).toUpperCase())
      .join('');
  }

  override render() {
    return html`
      <div class="card" part="card">
        ${this.loading
          ? Array.from({ length: 4 }).map(
              () => html`<div class="skeleton">
                <span class="circle"></span>
                <span class="lines"><span class="line" style="width:52%"></span><span class="line short"></span></span>
              </div>`,
            )
          : nothing}
        ${!this.loading && this.items.length === 0
          ? html`<div class="empty">${this.emptyText}</div>`
          : nothing}
        ${!this.loading
          ? this.items.map(
              (item, index) => html`<div class="row" part="item" data-index=${index}>
                ${item.avatar ? html`<span class="avatar">${this.initials(item.avatar)}</span>` : nothing}
                <span class="body">
                  <span class="title">${item.title}</span>
                  ${item.description ? html`<span class="desc">${item.description}</span>` : nothing}
                </span>
                ${item.meta ? html`<span class="meta">${item.meta}</span>` : nothing}
                ${item.actions?.length
                  ? html`<span class="actions">
                      ${item.actions.map(
                        (action) => html`<button
                          class=${action.danger ? 'danger' : ''}
                          type="button"
                          @click=${() => this.emit('d-action', { id: item.id, action })}
                        >${action.label}</button>`,
                      )}
                    </span>`
                  : nothing}
              </div>`,
            )
          : nothing}
        ${this.loadable && !this.loading
          ? html`<div class="more">
              <button type="button" ?disabled=${this.loadingMore} @click=${() => this.emit('d-load-more', {})}>
                ${this.loadingMore ? 'Loading…' : this.loadText}
              </button>
            </div>`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-list': DList;
  }
}
