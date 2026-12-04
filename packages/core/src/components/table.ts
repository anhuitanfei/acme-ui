import { html, css, nothing } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';

export type TableAlign = 'start' | 'center' | 'end';
export type TableRow = Record<string, unknown>;

export interface TableColumn {
  key: string;
  label: string;
  align?: TableAlign;
  width?: string;
  /** Hide this column in the <=640px card layout. */
  hideOnMobile?: boolean;
  /** Optional text formatter for the cell value. */
  format?: (value: unknown, row: TableRow, rowIndex: number) => string;
}

/**
 * `<ui-table>` — data table that becomes a card list inside narrow containers.
 * The 640px switch is a CSS container query on the host, so it responds to the
 * component's own width rather than the viewport.
 *
 * @attr columns - Property only: TableColumn[]
 * @attr rows - Property only: TableRow[]
 */
@customElement('ui-table')
export class UiTable extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }

      .table-wrap {
        inline-size: 100%;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        border-radius: var(--ui-radius-lg, 16px);
      }

      table {
        inline-size: 100%;
        border-collapse: collapse;
        font-size: var(--ui-text-sm, 0.875rem);
        color: var(--ui-color-text, #0f172a);
        background: var(--ui-color-surface, #fff);
      }

      caption {
        padding-block-end: var(--ui-space-2, 8px);
        text-align: start;
        font-weight: var(--ui-font-weight-semibold, 600);
        color: var(--ui-color-text, #0f172a);
      }

      thead th {
        padding: var(--ui-space-3, 12px) var(--ui-space-4, 16px);
        background: var(--ui-color-surface-muted, #f8fafc);
        border-block-end: 1px solid var(--ui-color-border-subtle, #e2e8f0);
        color: var(--ui-color-text-muted, #475569);
        font-size: var(--ui-text-xs, 0.75rem);
        font-weight: var(--ui-font-weight-semibold, 600);
        letter-spacing: var(--ui-tracking-wide, 0.02em);
        text-transform: uppercase;
        text-align: start;
        white-space: nowrap;
      }

      tbody td {
        padding: var(--ui-space-3, 12px) var(--ui-space-4, 16px);
        border-block-end: 1px solid var(--ui-color-border-subtle, #e2e8f0);
        text-align: start;
        vertical-align: middle;
      }

      tbody tr {
        transition:
          transform var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease),
          background-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          box-shadow var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      tbody tr:last-child td {
        border-block-end: 0;
      }

      tbody tr:hover {
        background: var(--ui-color-surface-muted, #f8fafc);
        transform: translateY(-1px);
        box-shadow: var(--ui-shadow-2, none);
      }

      :host([striped]) tbody tr:nth-child(even) {
        background: var(--ui-color-surface-muted, #f8fafc);
      }

      :host([dense]) thead th,
      :host([dense]) tbody td {
        padding-block: var(--ui-space-2, 8px);
      }

      .align-center {
        text-align: center;
      }

      .align-end {
        text-align: end;
      }

      .empty {
        padding: var(--ui-space-8, 32px);
        text-align: center;
        color: var(--ui-color-text-subtle, #857c70);
      }

      @keyframes ui-table-card-in {
        from {
          opacity: 0;
          transform: translateY(6px) scale(0.99);
        }
      }

      @container (max-width: 639px) {
        .table-wrap {
          overflow: visible;
          border-radius: 0;
        }

        table,
        tbody,
        tr {
          display: block;
          inline-size: 100%;
        }

        thead {
          position: absolute;
          inline-size: 1px;
          block-size: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
        }

        caption {
          display: block;
          padding-block-end: var(--ui-space-3, 12px);
        }

        tbody {
          display: grid;
          gap: var(--ui-space-3, 12px);
        }

        tbody tr {
          overflow: hidden;
          background: var(--ui-color-surface, #fff);
          border: 1px solid var(--ui-color-border-subtle, #e2e8f0);
          border-radius: var(--ui-radius-lg, 16px);
          box-shadow: var(--ui-shadow-1, none);
          padding-block: var(--ui-space-1, 4px);
          animation: ui-table-card-in var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease) both;
        }

        tbody tr:hover {
          background: var(--ui-color-surface, #fff);
          transform: translateY(-2px);
          box-shadow: var(--ui-shadow-3, var(--ui-shadow-1, none));
        }

        :host([striped]) tbody tr:nth-child(even) {
          background: var(--ui-color-surface-muted, #f8fafc);
        }

        tbody td {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: var(--ui-space-4, 16px);
          padding: var(--ui-space-2, 8px) var(--ui-space-4, 16px);
          border: 0;
          text-align: end;
          overflow-wrap: anywhere;
        }

        tbody td::before {
          content: attr(data-label);
          flex: none;
          font-size: var(--ui-text-xs, 0.75rem);
          font-weight: var(--ui-font-weight-medium, 500);
          color: var(--ui-color-text-muted, #475569);
          text-align: start;
          text-transform: uppercase;
          letter-spacing: var(--ui-tracking-wide, 0.02em);
        }

        tbody td[data-hide-mobile] {
          display: none;
        }

        tbody td.empty {
          display: block;
          text-align: center;
          padding: var(--ui-space-6, 24px);
        }

        tbody td.empty::before {
          content: none;
        }

        .align-center,
        .align-end {
          text-align: end;
        }
      }
    `,
  ];

  @property({ type: Array }) columns: TableColumn[] = [];
  @property({ type: Array }) rows: TableRow[] = [];
  @property() caption = '';
  @property({ type: Boolean, reflect: true }) striped = false;
  @property({ type: Boolean, reflect: true }) dense = false;
  @property() emptyText = '';
  @property({ attribute: false }) rowKey?: string | ((row: TableRow, index: number) => string | number);

  override render() {
    const columns = this.columns;
    return html`
      <div class="table-wrap" part="wrapper">
        <table part="table">
          ${this.caption ? html`<caption>${this.caption}</caption>` : nothing}
          <thead part="thead">
            <tr>
              ${columns.map(
                (column) => html`<th
                  part="th"
                  scope="col"
                  class=${column.align ? `align-${column.align}` : ''}
                  style=${column.width ? `width:${column.width}` : nothing}
                >
                  ${column.label}
                </th>`,
              )}
            </tr>
          </thead>
          <tbody part="tbody">
            ${this.rows.length === 0
              ? html`<tr>
                  <td class="empty" colspan=${Math.max(columns.length, 1)} part="empty">
                    ${this.emptyText || this.t('table.empty')}
                  </td>
                </tr>`
              : this.rows.map((row, rowIndex) => this.renderRow(row, rowIndex))}
          </tbody>
        </table>
      </div>
    `;
  }

  private renderRow(row: TableRow, rowIndex: number) {
    const key =
      typeof this.rowKey === 'function'
        ? this.rowKey(row, rowIndex)
        : this.rowKey
          ? String(row[this.rowKey])
          : rowIndex;
    return html`
      <tr part="row" data-key=${String(key)}>
        ${this.columns.map((column) => {
          const raw = row[column.key];
          const value = column.format ? column.format(raw, row, rowIndex) : raw == null ? '' : String(raw);
          return html`<td
            part="cell"
            data-label=${column.label}
            data-hide-mobile=${column.hideOnMobile ? '' : nothing}
            class=${column.align ? `align-${column.align}` : ''}
          >
            ${value}
          </td>`;
        })}
      </tr>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-table': UiTable;
  }
}
