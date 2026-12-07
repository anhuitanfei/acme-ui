import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface TableFilterOption {
  label: string;
  value: string;
}

export interface TableColumn {
  key: string;
  label: string;
  width?: number;
  align?: 'left' | 'center' | 'right';
  mono?: boolean;
  sortable?: boolean;
  filter?: TableFilterOption[];
}

export interface TableRow {
  id: string | number;
  [key: string]: unknown;
}

@customElement('d-table')
export class DTable extends DesktopElement {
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
      .batch {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        height: 40px;
        padding: 0 var(--ui-space-4);
        background: color-mix(in srgb, var(--ui-color-primary) 6%, var(--ui-color-surface));
        border-bottom: 1px solid var(--ui-color-border-subtle);
        font-size: 12px;
        color: var(--ui-color-text);
        animation: batch-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes batch-in {
        from {
          opacity: 0;
          transform: translateY(-4px);
        }
      }
      .batch strong {
        font-weight: 600;
      }
      .batch .spacer {
        flex: 1;
      }
      .batch button {
        height: 26px;
        padding: 0 9px;
        border-radius: 7px;
        font-size: 12px;
        color: var(--ui-color-text);
      }
      .batch button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .batch button.danger {
        color: var(--ui-color-system-red);
      }
      .wrap {
        overflow: auto;
        max-height: var(--d-table-height, 480px);
        scrollbar-width: thin;
      }
      table {
        width: 100%;
        min-width: 540px;
        border-collapse: separate;
        border-spacing: 0;
        table-layout: fixed;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
      }
      col.check {
        width: 44px;
      }
      col.actions {
        width: 44px;
      }
      thead th {
        position: sticky;
        top: 0;
        z-index: 2;
        height: 36px;
        padding: 0 12px;
        background: var(--ui-color-surface);
        border-bottom: 1px solid var(--ui-color-separator-opaque);
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-caption-2);
        letter-spacing: var(--ui-tracking-caption-2);
        font-weight: 500;
        text-align: left;
        text-transform: uppercase;
        white-space: nowrap;
        user-select: none;
      }
      thead th.right {
        text-align: right;
      }
      thead th.center {
        text-align: center;
      }
      thead th .head {
        position: relative;
        display: flex;
        align-items: center;
        height: 100%;
        gap: 6px;
      }
      thead th.right .head {
        justify-content: flex-end;
      }
      thead th.center .head {
        justify-content: center;
      }
      .resizer {
        position: absolute;
        top: 8px;
        right: -7px;
        bottom: 8px;
        width: 14px;
        cursor: col-resize;
        z-index: 1;
      }
      .resizer::after {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        left: 6px;
        width: 1px;
        background: var(--ui-color-border);
        opacity: 0;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .resizer:hover::after {
        opacity: 1;
      }
      tbody td {
        height: var(--ui-layout-desktop-row);
        padding: 0 12px;
        border-bottom: 1px solid var(--ui-color-separator);
        color: var(--ui-color-label);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      tbody tr:last-child td {
        border-bottom: 0;
      }
      tbody tr:hover td {
        background: var(--ui-color-fill-4);
      }
      tbody tr:focus-visible {
        outline: 2px solid var(--ui-color-primary);
        outline-offset: -2px;
        box-shadow: inset 0 0 0 4px var(--ui-color-focus-ring);
      }
      tbody tr:focus-visible td {
        background: color-mix(in srgb, var(--ui-color-primary) 4%, transparent);
      }
      tbody tr[data-selected='true'] td {
        background: color-mix(in srgb, var(--ui-color-primary) 5%, transparent);
      }
      tbody tr[data-selected='true']:hover td {
        background: color-mix(in srgb, var(--ui-color-primary) 7%, transparent);
      }
      td.right {
        text-align: right;
      }
      td.center {
        text-align: center;
      }
      td.mono {
        font-family: var(--ui-font-mono);
        font-size: 12px;
        color: var(--ui-color-text-muted);
      }
      td .muted {
        color: var(--ui-color-text-muted);
      }
      .check {
        width: 15px;
        height: 15px;
        margin: 0;
        accent-color: var(--ui-color-primary);
        cursor: pointer;
      }
      .row-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 6px;
        color: var(--ui-color-label-3);
        opacity: 0.5;
        transition:
          opacity var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      tbody tr:hover .row-action,
      .row-action:focus-visible {
        opacity: 1;
      }
      .row-action:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 200px;
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-footnote);
        text-align: center;
      }
      .empty svg {
        color: var(--ui-color-border-strong);
      }
      .empty .title {
        color: var(--ui-color-text);
        font-weight: 500;
      }
      .empty .hint {
        font-size: 12px;
      }
      .sk {
        height: 10px;
        border-radius: 4px;
        background: linear-gradient(
          90deg,
          var(--ui-color-surface-muted) 0%,
          color-mix(in srgb, var(--ui-color-text) 6%, var(--ui-color-surface-muted)) 50%,
          var(--ui-color-surface-muted) 100%
        );
        background-size: 200% 100%;
        animation: shimmer 1.4s var(--ui-ease-standard) infinite;
      }
      @keyframes shimmer {
        to {
          background-position: -200% 0;
        }
      }
      .custom-batch {
        display: contents;
      }
      .sort {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 100%;
        padding: 0;
        margin: 0;
        color: inherit;
        font: inherit;
        letter-spacing: inherit;
        text-transform: inherit;
      }
      .sort:hover {
        color: var(--ui-color-text);
      }
      .sort-mark {
        display: inline-flex;
        flex-direction: column;
        gap: 1px;
        color: var(--ui-color-label-4);
      }
      .sort-mark svg {
        width: 7px;
        height: 4px;
        display: block;
      }
      .sort-mark .on {
        color: var(--ui-color-primary);
      }
      .filter {
        display: inline-grid;
        place-items: center;
        width: 20px;
        height: 20px;
        margin-right: -4px;
        padding: 0;
        border-radius: 5px;
        color: var(--ui-color-label-3);
      }
      .filter:hover,
      .filter[aria-expanded='true'] {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .filter[data-active] {
        color: var(--ui-color-primary);
      }
      .filter svg {
        width: 11px;
        height: 11px;
      }
      .filter-menu {
        position: absolute;
        top: calc(100% + 4px);
        right: -4px;
        z-index: 3;
        min-width: 150px;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-overlay);
        text-transform: none;
        letter-spacing: 0;
        font-weight: 400;
        font-size: 12px;
      }
      .filter-menu button {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        color: var(--ui-color-text);
        text-align: left;
      }
      .filter-menu button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .filter-menu button[aria-checked='true'] {
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .filter-menu .tick {
        width: 12px;
        height: 12px;
      }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-3);
        min-height: 42px;
        padding: 0 var(--ui-space-4);
        border-top: 1px solid var(--ui-color-separator);
        color: var(--ui-color-text-subtle);
        font-size: 11px;
      }
      .footer .pages {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .footer button {
        display: grid;
        place-items: center;
        min-width: 26px;
        height: 26px;
        padding: 0 6px;
        border-radius: 6px;
        color: var(--ui-color-text-muted);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
      }
      .footer button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .footer button[aria-current='true'] {
        background: var(--ui-color-primary-soft);
        color: var(--ui-color-primary);
        font-weight: 600;
      }
      .footer button:disabled {
        opacity: 0.35;
      }
      .footer .ellipsis {
        padding: 0 2px;
        color: var(--ui-color-text-subtle);
      }
      .footer select {
        height: 26px;
        padding: 0 4px;
        border: 1px solid var(--ui-color-border);
        border-radius: 6px;
        background: var(--ui-color-surface);
        font-size: 11px;
      }
    `,
  ];

  @property({ attribute: false }) columns: TableColumn[] = [];
  @property({ attribute: false }) rows: TableRow[] = [];
  @property({ attribute: false }) selectedKeys: Array<string | number> = [];
  @property({ attribute: 'key-field' }) keyField = 'id';
  @property({ type: Boolean, reflect: true }) selectable = false;
  @property({ type: Boolean, reflect: true }) resizable = false;
  @property({ type: Boolean, reflect: true }) loading = false;
  @property({ attribute: 'empty-title' }) emptyTitle = 'No results';
  @property({ attribute: 'empty-hint' }) emptyHint = 'Try adjusting your search or filters.';
  @property({ attribute: 'clear-label' }) clearLabel = 'Clear';
  @property({ attribute: 'count-suffix' }) countSuffix = 'selected';
  @property({ attribute: false }) filters: Record<string, string> = {};
  @property({ type: Boolean, reflect: true }) paginated = false;
  @property({ type: Number, attribute: 'page-size' }) pageSize = 5;
  @property({ attribute: false }) pageSizes: number[] = [5, 10, 20];

  @state() private sortKey = '';
  @state() private sortDir: '' | 'asc' | 'desc' = '';
  @state() private page = 1;
  @state() private openFilter = '';

  private viewRows(): TableRow[] {
    let rows = [...this.rows];
    Object.entries(this.filters).forEach(([key, value]) => {
      if (value) rows = rows.filter((row) => String(row[key] ?? '') === value);
    });
    if (this.sortKey && this.sortDir) {
      const direction = this.sortDir === 'asc' ? 1 : -1;
      rows.sort((a, b) => {
        const left = a[this.sortKey];
        const right = b[this.sortKey];
        if (typeof left === 'number' && typeof right === 'number') return (left - right) * direction;
        return String(left ?? '').localeCompare(String(right ?? ''), undefined, { numeric: true }) * direction;
      });
    }
    return rows;
  }

  private toggleSort(column: TableColumn): void {
    if (!column.sortable) return;
    let direction: '' | 'asc' | 'desc' = 'asc';
    if (this.sortKey === column.key) direction = this.sortDir === 'asc' ? 'desc' : this.sortDir === 'desc' ? '' : 'asc';
    this.sortKey = direction ? column.key : '';
    this.sortDir = direction;
    this.page = 1;
    this.emit('d-sort', { key: direction ? column.key : '', direction });
  }

  private setFilter(key: string, value: string): void {
    this.filters = { ...this.filters, [key]: value };
    this.page = 1;
    this.openFilter = '';
    this.emit('d-filter', { key, value, filters: this.filters });
  }

  private closeFilter = (): void => {
    if (!this.openFilter) return;
    this.openFilter = '';
  };

  private onFilterDocClick = (event: Event): void => {
    if (!(event.target as HTMLElement).closest?.('.filter-area')) this.closeFilter();
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('openFilter')) {
      if (this.openFilter) document.addEventListener('pointerdown', this.onFilterDocClick);
      else document.removeEventListener('pointerdown', this.onFilterDocClick);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onFilterDocClick);
  }

  private pageList(pages: number, current: number): Array<number | '…'> {
    if (pages <= 7) return Array.from({ length: pages }, (_, index) => index + 1);
    const list: Array<number | '…'> = [1];
    if (current > 3) list.push('…');
    for (let index = Math.max(2, current - 1); index <= Math.min(pages - 1, current + 1); index += 1) {
      list.push(index);
    }
    if (current < pages - 2) list.push('…');
    list.push(pages);
    return list;
  }

  private goPage(next: number, pages: number): void {
    const page = Math.max(1, Math.min(pages, next));
    if (page === this.page) return;
    this.page = page;
    this.emit('d-page-change', { page, pageSize: this.pageSize });
  }

  private key(row: TableRow): string {
    return String(row[this.keyField] ?? row.id);
  }

  private toggleRow(key: string, checked: boolean) {
    const set = new Set(this.selectedKeys.map(String));
    if (checked) set.add(key);
    else set.delete(key);
    this.selectedKeys = [...set];
    this.emit('d-selection-change', { keys: this.selectedKeys });
  }

  private toggleAll(checked: boolean, rows: TableRow[] = this.rows) {
    this.selectedKeys = checked ? rows.map((row) => this.key(row)) : [];
    this.emit('d-selection-change', { keys: this.selectedKeys });
  }

  private startResize(event: PointerEvent, index: number) {
    if (!this.resizable) return;
    const th = (event.currentTarget as HTMLElement).closest('th');
    if (!th) return;
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = th.getBoundingClientRect().width;
    const col = this.renderRoot.querySelectorAll('col')[index + (this.selectable ? 1 : 0)] as HTMLElement | undefined;
    const move = (moveEvent: PointerEvent) => {
      const width = Math.max(72, startWidth + moveEvent.clientX - startX);
      if (col) col.style.width = `${width}px`;
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      this.emit('d-column-resize', { index, width: col?.style.width });
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  }

  private onRowMenu(event: MouseEvent, row: TableRow) {
    this.emit('d-row-menu', { key: this.key(row), row, x: event.clientX, y: event.clientY });
  }

  private focusRow(index: number) {
    const rows = this.renderRoot.querySelectorAll<HTMLElement>('tbody tr[data-key]');
    if (!rows.length) return;
    rows[Math.max(0, Math.min(rows.length - 1, index))]?.focus();
  }

  private onRowKey(event: KeyboardEvent, row: TableRow, index: number) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.focusRow(index + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.focusRow(index - 1);
    } else if (this.selectable && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      const key = this.key(row);
      this.toggleRow(key, !this.selectedKeys.map(String).includes(key));
    }
  }

  override render() {
    const selected = new Set(this.selectedKeys.map(String));
    const filtered = this.viewRows();
    const pages = Math.max(1, Math.ceil(filtered.length / Math.max(1, this.pageSize)));
    const current = Math.min(this.page, pages);
    const view = this.paginated
      ? filtered.slice((current - 1) * this.pageSize, current * this.pageSize)
      : filtered;
    const allSelected = view.length > 0 && view.every((row) => selected.has(this.key(row)));
    const start = filtered.length === 0 ? 0 : (current - 1) * this.pageSize + 1;
    const end = Math.min(filtered.length, current * this.pageSize);
    return html`
      <div class="card" part="card">
        ${this.selectedKeys.length
          ? html`<div class="batch" part="batch">
              <strong>${this.selectedKeys.length} ${this.countSuffix}</strong>
              <slot name="batch"></slot>
              <span class="spacer"></span>
              <button type="button" @click=${() => this.toggleAll(false)}>${this.clearLabel}</button>
            </div>`
          : nothing}
        <div class="wrap" part="wrap">
          <table>
            <caption class="sr-only">Data table</caption>
            <colgroup>
              ${this.selectable ? html`<col class="check" />` : nothing}
              ${this.columns.map((column) => html`<col style=${column.width ? `width:${column.width}px` : ''} />`)}
              <col class="actions" />
            </colgroup>
            <thead>
              <tr>
                ${this.selectable
                  ? html`<th>
                      <input
                        class="check"
                        type="checkbox"
                        aria-label="Select all rows"
                        .checked=${allSelected}
                        .indeterminate=${view.some((row) => selected.has(this.key(row))) && !allSelected}
                        @change=${(event: Event) =>
                          this.toggleAll((event.target as HTMLInputElement).checked, view)}
                      />
                    </th>`
                  : nothing}
                ${this.columns.map(
                  (column, index) => html`<th class=${column.align ?? ''}>
                    <div class="head">
                      ${column.sortable
                        ? html`<button type="button" class="sort" @click=${() => this.toggleSort(column)}>
                            ${column.label}
                            <span class="sort-mark" aria-hidden="true">
                              <svg viewBox="0 0 8 4" fill="currentColor" class=${this.sortKey === column.key && this.sortDir === 'asc' ? 'on' : ''}><path d="M4 0 8 4H0z" /></svg>
                              <svg viewBox="0 0 8 4" fill="currentColor" class=${this.sortKey === column.key && this.sortDir === 'desc' ? 'on' : ''}><path d="M0 0h8L4 4z" /></svg>
                            </span>
                          </button>`
                        : column.label}
                      ${column.filter
                        ? html`<span class="filter-area" style="display:contents">
                            <button
                              type="button"
                              class="filter"
                              aria-label=${`Filter ${column.label}`}
                              aria-expanded=${this.openFilter === column.key ? 'true' : 'false'}
                              ?data-active=${Boolean(this.filters[column.key])}
                              @click=${(event: MouseEvent) => {
                                event.stopPropagation();
                                this.openFilter = this.openFilter === column.key ? '' : column.key;
                              }}
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16l-6.5 8v5.5L10.5 21v-8z" /></svg>
                            </button>
                            ${this.openFilter === column.key
                              ? html`<div class="filter-menu" role="menu">
                                  ${[{ label: 'All', value: '' }, ...column.filter].map(
                                    (option) => html`
                                      <button
                                        type="button"
                                        role="menuitemradio"
                                        aria-checked=${(this.filters[column.key] ?? '') === option.value ? 'true' : 'false'}
                                        @click=${(event: MouseEvent) => {
                                          event.stopPropagation();
                                          this.setFilter(column.key, option.value);
                                        }}
                                      >
                                        ${option.label}
                                        ${(this.filters[column.key] ?? '') === option.value
                                          ? html`<svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7" /></svg>`
                                          : nothing}
                                      </button>
                                    `,
                                  )}
                                </div>`
                              : nothing}
                          </span>`
                        : nothing}
                      ${this.resizable
                        ? html`<span class="resizer" @pointerdown=${(event: PointerEvent) => this.startResize(event, index)}></span>`
                        : nothing}
                    </div>
                  </th>`,
                )}
                <th><span class="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              ${this.loading
                ? Array.from({ length: 6 }).map(
                    () => html`<tr>
                      ${this.selectable ? html`<td></td>` : nothing}
                      ${this.columns.map(
                        () => html`<td><div class="sk" style="width:${40 + Math.random() * 40}%"></div></td>`,
                      )}
                      <td></td>
                    </tr>`,
                  )
                : nothing}
              ${!this.loading && view.length === 0
                ? html`<tr>
                    <td colspan=${this.columns.length + 1 + (this.selectable ? 1 : 0)}>
                      <div class="empty" part="empty">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                          <rect x="3" y="5" width="18" height="14" rx="3"></rect>
                          <path d="M3 10h18M9 10v9"></path>
                        </svg>
                        <div class="title">${this.emptyTitle}</div>
                        <div class="hint">${this.emptyHint}</div>
                      </div>
                    </td>
                  </tr>`
                : nothing}
              ${!this.loading
                ? view.map((row, rowIndex) => {
                    const key = this.key(row);
                    const isSelected = selected.has(key);
                    return html`<tr
                      data-selected=${isSelected ? 'true' : 'false'}
                      data-key=${key}
                      tabindex=${isSelected || (this.selectedKeys.length === 0 && rowIndex === 0) ? '0' : '-1'}
                      @keydown=${(event: KeyboardEvent) => this.onRowKey(event, row, rowIndex)}
                    >
                      ${this.selectable
                        ? html`<td>
                            <input
                              class="check"
                              type="checkbox"
                              aria-label="Select row ${key}"
                              .checked=${isSelected}
                              @change=${(event: Event) =>
                                this.toggleRow(key, (event.target as HTMLInputElement).checked)}
                            />
                          </td>`
                        : nothing}
                      ${this.columns.map(
                        (column) => html`<td class=${`${column.align ?? ''} ${column.mono ? 'mono' : ''}`}>
                          ${row[column.key] ?? '—'}
                        </td>`,
                      )}
                      <td>
                        <button
                          class="row-action"
                          type="button"
                          aria-label="Row actions"
                          @click=${(event: MouseEvent) => this.onRowMenu(event, row)}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <circle cx="5" cy="12" r="1.6"></circle>
                            <circle cx="12" cy="12" r="1.6"></circle>
                            <circle cx="19" cy="12" r="1.6"></circle>
                          </svg>
                        </button>
                      </td>
                    </tr>`;
                  })
                : nothing}
            </tbody>
          </table>
        </div>
        ${this.paginated
          ? html`<div class="footer" part="footer">
              <span>${start}–${end} of ${filtered.length}</span>
              <div class="pages">
                <select
                  aria-label="Rows per page"
                  .value=${String(this.pageSize)}
                  @change=${(event: Event) => {
                    this.pageSize = Number((event.target as HTMLSelectElement).value);
                    this.page = 1;
                    this.emit('d-page-change', { page: 1, pageSize: this.pageSize });
                  }}
                >
                  ${this.pageSizes.map(
                    (size) => html`<option value=${String(size)} ?selected=${size === this.pageSize}>${size} / page</option>`,
                  )}
                </select>
                <button
                  type="button"
                  aria-label="Previous page"
                  ?disabled=${current <= 1}
                  @click=${() => this.goPage(current - 1, pages)}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7" /></svg>
                </button>
                ${this.pageList(pages, current).map((item) =>
                  item === '…'
                    ? html`<span class="ellipsis" aria-hidden="true">…</span>`
                    : html`<button
                        type="button"
                        aria-label=${`Page ${item}`}
                        aria-current=${item === current ? 'true' : 'false'}
                        @click=${() => this.goPage(item, pages)}
                      >
                        ${item}
                      </button>`,
                )}
                <button
                  type="button"
                  aria-label="Next page"
                  ?disabled=${current >= pages}
                  @click=${() => this.goPage(current + 1, pages)}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7" /></svg>
                </button>
              </div>
            </div>`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-table': DTable;
  }
}
