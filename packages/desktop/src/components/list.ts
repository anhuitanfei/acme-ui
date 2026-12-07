import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

let listInstances = 0;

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
      .item:last-child .row {
        border-bottom: 0;
      }
      .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 2.5%, transparent);
      }
      .expand-toggle {
        display: inline-grid;
        place-items: center;
        width: 22px;
        height: 22px;
        flex: none;
        border-radius: 5px;
        color: var(--ui-color-text-subtle);
        transition:
          color var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .expand-toggle:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .expand-toggle:disabled {
        opacity: 0.35;
        cursor: default;
      }
      .expand-toggle svg {
        width: 11px;
        height: 11px;
        transition: transform var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .expand-toggle[aria-expanded='true'] svg {
        transform: rotate(90deg);
      }
      .detail {
        display: grid;
        grid-template-rows: 0fr;
        background: var(--ui-color-surface-muted);
        transition: grid-template-rows var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .detail.open {
        grid-template-rows: 1fr;
      }
      .detail-inner {
        overflow: hidden;
      }
      .detail-body {
        margin: 0 var(--ui-space-4) 10px;
        padding: 10px 12px;
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-muted);
        font-size: 12px;
        line-height: 1.55;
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
        .detail {
          transition: none;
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
  @property({ type: Boolean, reflect: true }) expandable = false;
  @property({ attribute: false }) expandedKeys?: Array<string | number>;
  @property({ attribute: false }) expandRender?: (item: ListItem) => unknown;
  @property({ attribute: false }) rowExpandable?: (item: ListItem) => boolean;

  @state() private internalExpanded: string[] = [];
  private readonly controlId = `d-list-${++listInstances}`;

  private isExpanded(key: string): boolean {
    return new Set((this.expandedKeys ?? this.internalExpanded).map(String)).has(key);
  }

  private toggleExpanded(item: ListItem): void {
    const key = String(item.id);
    const expanded = new Set((this.expandedKeys ?? this.internalExpanded).map(String));
    const isOpen = expanded.has(key);
    if (isOpen) expanded.delete(key);
    else expanded.add(key);
    const next = [...expanded];
    if (!this.expandedKeys) this.internalExpanded = next;
    this.emit('d-expand', { key: item.id, expanded: !isOpen, expandedKeys: next });
  }

  private canExpand(item: ListItem): boolean {
    return this.expandable && (this.rowExpandable ? this.rowExpandable(item) : true);
  }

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
          ? this.items.map((item, index) => {
              const key = String(item.id);
              const isOpen = this.isExpanded(key);
              const canExpand = this.canExpand(item);
              const detailId = `${this.controlId}-${index}`;
              return html`<div class="item" data-index=${index}>
                <div class="row" part="item" data-index=${index}>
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
                  ${this.expandable
                    ? canExpand
                      ? html`<button
                          type="button"
                          class="expand-toggle"
                          aria-label=${`${isOpen ? 'Collapse' : 'Expand'} details for ${item.title}`}
                          aria-expanded=${isOpen ? 'true' : 'false'}
                          aria-controls=${detailId}
                          title=${isOpen ? 'Collapse details' : 'Expand details'}
                          @click=${() => this.toggleExpanded(item)}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>
                        </button>`
                      : html`<button
                          type="button"
                          class="expand-toggle"
                          disabled
                          aria-label=${`No details for ${item.title}`}
                          aria-disabled="true"
                          title="No details"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>
                        </button>`
                    : nothing}
                </div>
                ${canExpand
                  ? html`<div
                      class=${`detail ${isOpen ? 'open' : ''}`}
                      id=${detailId}
                      role="region"
                      aria-label=${`Details for ${item.title}`}
                      aria-hidden=${isOpen ? nothing : 'true'}
                      ?inert=${!isOpen}
                    >
                      <div class="detail-inner">
                        <div class="detail-body">${this.expandRender ? this.expandRender(item) : ''}</div>
                      </div>
                    </div>`
                  : nothing}
              </div>`;
            })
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
