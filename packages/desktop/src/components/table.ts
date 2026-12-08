import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface TableFilterOption {
  label: string;
  value: string;
}

export type TableAlign = 'left' | 'center' | 'right';
export type TableSortDirection = 'asc' | 'desc';

export interface TableSort {
  key: string;
  direction: TableSortDirection;
}

export interface TableColumn {
  key: string;
  label: string;
  width?: number;
  align?: TableAlign;
  mono?: boolean;
  sortable?: boolean;
  filter?: TableFilterOption[];
  filterMultiple?: boolean;
  filteredValue?: string[];
  fixed?: 'left' | 'right';
  ellipsis?: boolean;
  hidden?: boolean;
  editable?: boolean;
  children?: TableColumn[];
  render?: (value: unknown, row: TableRow, index: number) => unknown;
  className?: string;
}

export interface TableRow {
  id?: string | number;
  children?: TableRow[];
  [key: string]: unknown;
}

export interface TablePagination {
  current?: number;
  pageSize?: number;
  total?: number;
  pageSizes?: number[];
  showSizeChanger?: boolean;
  remote?: boolean;
}

export type TableSize = 'sm' | 'md' | 'lg';

let instances = 0;

interface FlatRow {
  row: TableRow;
  key: string;
  depth: number;
  hasChildren: boolean;
}

interface LeafColumn extends TableColumn {
  parentLabel?: string;
}

@customElement('d-table')
export class DTable extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        --_table-header-bg: var(--ui-table-header-bg);
        --_table-header-hover-bg: var(--ui-table-header-hover-bg);
        --_table-header-fg: var(--ui-table-header-fg);
        --_table-header-muted-fg: var(--ui-table-header-muted-fg);
        --_table-header-border: var(--ui-table-header-border);
        --_table-header-shadow: var(--ui-table-header-shadow);
        --_table-header-height: var(--ui-table-header-height);
        --_table-header-group-height: var(--ui-table-header-group-height);
        --_table-header-font-size: var(--ui-table-header-font-size);
        --_table-header-font-weight: var(--ui-table-header-font-weight);
        --_table-header-tracking: var(--ui-table-header-tracking);
        --_table-header-line-height: var(--ui-table-header-line-height);
        --_table-header-transform: none;
      }
      :host([header-tone='plain']) {
        --_table-header-bg: var(--ui-color-surface);
        --_table-header-hover-bg: transparent;
        --_table-header-fg: var(--ui-color-label-2);
        --_table-header-muted-fg: var(--ui-color-label-2);
        --_table-header-border: var(--ui-color-separator-opaque);
        --_table-header-shadow: none;
        --_table-header-height: 36px;
        --_table-header-group-height: 32px;
        --_table-header-font-size: var(--ui-text-caption-2);
        --_table-header-font-weight: 500;
        --_table-header-tracking: var(--ui-tracking-caption-2);
        --_table-header-line-height: var(--ui-leading-footnote);
        --_table-header-transform: uppercase;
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
      .toolbar {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 44px;
        padding: 0 var(--ui-space-4);
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .toolbar .spacer {
        flex: 1;
      }
      .toolbar .search {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 150px;
        height: 30px;
        padding: 0 9px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-muted);
      }
      .toolbar .search:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      .toolbar .search input {
        min-width: 0;
        flex: 1;
        border: 0;
        background: transparent;
        color: var(--ui-color-text);
        font-size: 12px;
        outline: none;
      }
      .toolbar .search svg {
        flex: none;
        width: 12px;
        height: 12px;
      }
      .toolbar-button {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 30px;
        padding: 0 10px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        font-size: 12px;
      }
      .toolbar-button:hover,
      .toolbar-button[aria-expanded='true'] {
        border-color: var(--ui-color-border-strong);
        background: var(--ui-color-surface-muted);
      }
      .toolbar-button svg {
        width: 12px;
        height: 12px;
      }
      .column-area {
        position: relative;
      }
      .column-menu {
        position: absolute;
        top: calc(100% + 6px);
        right: 0;
        z-index: 8;
        width: 210px;
        padding: 6px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-overlay);
      }
      .column-menu .row {
        display: flex;
        align-items: center;
        gap: 6px;
        height: 30px;
        padding: 0 6px;
        border-radius: 6px;
        color: var(--ui-color-text);
        font-size: 12px;
      }
      .column-menu .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .column-menu .row label {
        display: flex;
        flex: 1;
        align-items: center;
        gap: 7px;
        min-width: 0;
        cursor: pointer;
      }
      .column-menu .row label span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .column-menu .move {
        display: inline-grid;
        place-items: center;
        width: 22px;
        height: 22px;
        border-radius: 5px;
        color: var(--ui-color-text-muted);
      }
      .column-menu .move:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .column-menu .move:disabled {
        opacity: 0.3;
      }
      .column-menu .move svg {
        width: 10px;
        height: 10px;
      }
      .wrap {
        overflow: auto;
        max-height: var(--d-table-height, 480px);
        scrollbar-width: thin;
        position: relative;
      }
      .wrap[data-height] {
        max-height: none;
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
      table.bordered {
        border-collapse: separate;
      }
      table.bordered th,
      table.bordered td {
        border-right: 1px solid var(--ui-color-separator);
      }
      table.bordered th:last-child,
      table.bordered td:last-child {
        border-right: 0;
      }
      col.check {
        width: 44px;
      }
      col.expand {
        width: 44px;
      }
      col.actions {
        width: 44px;
      }
      table.no-sticky thead th {
        position: static;
      }
      thead th {
        position: sticky;
        top: 0;
        z-index: 2;
        height: var(--_table-header-height);
        padding: 0 12px;
        background: var(--_table-header-bg);
        border-bottom: 1px solid var(--_table-header-border);
        color: var(--_table-header-fg);
        font-size: var(--_table-header-font-size);
        letter-spacing: var(--_table-header-tracking);
        line-height: var(--_table-header-line-height);
        font-weight: var(--_table-header-font-weight);
        text-align: left;
        text-transform: var(--_table-header-transform);
        white-space: nowrap;
        user-select: none;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      thead th[data-sortable] {
        cursor: pointer;
      }
      thead th[data-sortable]:hover {
        background: var(--_table-header-hover-bg);
      }
      thead th[data-sorted] {
        color: var(--ui-color-primary);
      }
      table.scrolled thead tr:last-child th {
        box-shadow: var(--_table-header-shadow);
      }
      thead tr.groups th {
        top: 0;
        height: var(--_table-header-group-height);
        border-bottom: 1px solid var(--ui-color-separator);
        text-align: center;
      }
      thead tr.groups th .head-label {
        display: inline-block;
        max-width: 100%;
        vertical-align: middle;
      }
      thead tr.groups + tr th {
        top: var(--_table-header-group-height);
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
        min-width: 0;
      }
      .head-label {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      thead th.right .head {
        justify-content: flex-end;
      }
      thead th.center .head {
        justify-content: center;
      }
      thead th.drag-over {
        box-shadow: inset 2px 0 0 var(--ui-color-primary);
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
      table.striped tbody tr[data-row]:nth-of-type(4n + 3) td,
      table.striped tbody tr[data-row]:nth-of-type(4n + 4) td {
        background: color-mix(in srgb, var(--ui-color-text) 2.2%, transparent);
      }
      tbody tr:last-child td {
        border-bottom: 0;
      }
      tbody tr[data-row]:hover td {
        background: var(--ui-color-fill-4);
      }
      tbody tr[data-row]:focus-visible {
        outline: 2px solid var(--ui-color-primary);
        outline-offset: -2px;
        box-shadow: inset 0 0 0 4px var(--ui-color-focus-ring);
      }
      tbody tr[data-row]:focus-visible td {
        background: color-mix(in srgb, var(--ui-color-primary) 4%, transparent);
      }
      tbody tr[data-selected='true'] td {
        background: color-mix(in srgb, var(--ui-color-primary) 5%, transparent);
      }
      tbody tr[data-selected='true']:hover td {
        background: color-mix(in srgb, var(--ui-color-primary) 7%, transparent);
      }
      table.size-sm tbody td {
        height: 34px;
        padding: 0 10px;
        font-size: 12px;
      }
      table.size-sm {
        --_table-header-height: var(--ui-table-header-height-sm);
        --_table-header-group-height: var(--ui-table-header-group-height-sm);
        --_table-header-font-size: var(--ui-table-header-font-size-sm);
      }
      table.size-sm thead th {
        padding: 0 10px;
      }
      table.size-lg {
        --_table-header-height: var(--ui-table-header-height-lg);
        --_table-header-group-height: var(--ui-table-header-group-height-lg);
        --_table-header-font-size: var(--ui-table-header-font-size-lg);
      }
      table.size-lg tbody td {
        height: 54px;
        padding: 0 16px;
        font-size: 14px;
      }
      table.size-lg thead th {
        padding: 0 16px;
      }
      :host([header-tone='plain']) table.size-sm {
        --_table-header-height: 32px;
        --_table-header-group-height: 30px;
      }
      :host([header-tone='plain']) table.size-lg {
        --_table-header-height: 42px;
        --_table-header-group-height: 42px;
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
      .cell-ellipsis {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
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
      .tree-toggle,
      .expand-toggle {
        display: inline-grid;
        place-items: center;
        flex: none;
        width: 18px;
        height: 18px;
        margin-right: 4px;
        border-radius: 4px;
        color: var(--ui-color-text-subtle);
        vertical-align: middle;
      }
      .tree-toggle:hover,
      .expand-toggle:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .tree-toggle svg,
      .expand-toggle svg {
        width: 10px;
        height: 10px;
        transition: transform var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .tree-toggle[aria-expanded='true'] svg,
      .expand-toggle[aria-expanded='true'] svg {
        transform: rotate(90deg);
      }
      .expand-cell {
        padding: 0;
        text-align: center;
      }
      .expand-cell .expand-toggle {
        margin: 0;
      }
      .expand-toggle:disabled {
        opacity: 0.35;
        cursor: default;
      }
      .expand-toggle:disabled:hover {
        background: none;
        color: var(--ui-color-text-subtle);
      }
      .expand-toggle.expand-all {
        color: var(--_table-header-muted-fg);
      }
      .expand-toggle.expand-all[aria-expanded='true'] svg {
        transform: rotate(180deg);
      }
      .cell-inline {
        display: inline-flex;
        align-items: center;
        max-width: 100%;
        vertical-align: middle;
      }
      .cell-inline > .cell-ellipsis {
        min-width: 0;
      }
      .edit-input {
        width: 100%;
        height: 26px;
        padding: 0 7px;
        border: 1px solid var(--ui-color-primary);
        border-radius: 5px;
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        font: inherit;
        outline: none;
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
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
        flex: 1 1 auto;
        align-items: center;
        justify-content: flex-start;
        gap: 4px;
        min-width: 0;
        height: 100%;
        padding: 0;
        margin: 0;
        color: inherit;
        font: inherit;
        letter-spacing: inherit;
        text-align: inherit;
        text-transform: inherit;
      }
      thead th.right .sort {
        justify-content: flex-end;
      }
      thead th.center .sort {
        justify-content: center;
      }
      .sort:hover {
        color: inherit;
      }
      thead th[data-sorted] .sort:hover {
        color: var(--ui-color-primary-hover);
      }
      :host([header-tone='plain']) thead th:not([data-sorted]) .sort:hover {
        color: var(--ui-color-text);
      }
      .sort-mark {
        display: inline-flex;
        flex: none;
        flex-direction: column;
        gap: 1px;
        color: var(--ui-color-label-4);
        transition: color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      thead th[data-sortable]:hover .sort-mark {
        color: var(--ui-color-label-3);
      }
      thead th[data-sorted] .sort-mark {
        color: color-mix(in srgb, var(--ui-color-primary) 40%, transparent);
      }
      .sort-mark svg {
        width: 8px;
        height: 5px;
        display: block;
      }
      .sort-mark .on {
        color: var(--ui-color-primary);
      }
      .sort-count {
        display: inline-grid;
        place-items: center;
        min-width: 13px;
        height: 13px;
        padding: 0 3px;
        border-radius: 7px;
        background: var(--ui-color-primary-soft);
        color: var(--ui-color-primary);
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0;
      }
      .filter {
        position: relative;
        display: inline-grid;
        place-items: center;
        flex: none;
        width: 20px;
        height: 20px;
        margin-right: -4px;
        padding: 0;
        border-radius: 5px;
        color: var(--ui-color-label-3);
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .filter:hover,
      .filter[aria-expanded='true'] {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .filter[data-active] {
        background: color-mix(in srgb, var(--ui-color-primary) 10%, transparent);
        color: var(--ui-color-primary);
      }
      .filter[data-active]::after {
        content: '';
        position: absolute;
        top: 3px;
        right: 3px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--ui-color-primary);
        box-shadow: 0 0 0 1.5px var(--_table-header-bg);
      }
      .filter svg {
        width: 11px;
        height: 11px;
      }
      .filter-area {
        display: contents;
      }
      .filter-menu {
        position: absolute;
        top: calc(100% + 4px);
        right: -4px;
        z-index: 6;
        min-width: 160px;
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
      .filter-menu .filter-actions {
        display: flex;
        gap: 4px;
        padding: 4px;
        border-top: 1px solid var(--ui-color-separator);
      }
      .filter-menu .filter-actions button {
        justify-content: center;
        height: 26px;
        font-size: 11px;
      }
      .filter-menu .filter-actions .apply {
        background: var(--ui-color-primary);
        color: var(--ui-color-on-primary, #fff);
      }
      tfoot th,
      tfoot td {
        position: sticky;
        bottom: 0;
        z-index: 2;
        height: 38px;
        padding: 0 12px;
        border-top: 1px solid var(--ui-color-separator-opaque);
        background: var(--ui-color-surface-muted);
        color: var(--ui-color-text);
        font-size: 12px;
        font-weight: 500;
        text-align: left;
        white-space: nowrap;
      }
      tfoot td.right {
        text-align: right;
      }
      tfoot td.center {
        text-align: center;
      }
      .spacer td {
        padding: 0;
        border: 0;
        background: transparent;
      }
      .expand-row > td {
        padding: 0 12px 10px;
        height: auto;
        background: var(--ui-color-surface-muted);
        white-space: normal;
      }
      .expand-content {
        padding: 10px 12px;
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-muted);
        font-size: 12px;
      }
      th.fixed-left,
      td.fixed-left,
      th.fixed-right,
      td.fixed-right {
        position: sticky;
        z-index: 3;
        background: var(--ui-color-surface);
      }
      thead th.fixed-left,
      thead th.fixed-right {
        z-index: 4;
        background: var(--_table-header-bg);
      }
      tbody tr:hover td.fixed-left,
      tbody tr:hover td.fixed-right {
        background: var(--ui-color-fill-4);
      }
      tbody tr[data-selected='true'] td.fixed-left,
      tbody tr[data-selected='true'] td.fixed-right {
        background: color-mix(in srgb, var(--ui-color-primary) 5%, var(--ui-color-surface));
      }
      tbody tr[data-selected='true']:hover td.fixed-left,
      tbody tr[data-selected='true']:hover td.fixed-right {
        background: color-mix(in srgb, var(--ui-color-primary) 7%, var(--ui-color-surface));
      }
      th.fixed-left.shadow,
      td.fixed-left.shadow {
        box-shadow: 10px 0 12px -10px color-mix(in srgb, var(--ui-color-text) 22%, transparent);
      }
      th.fixed-right.shadow,
      td.fixed-right.shadow {
        box-shadow: -10px 0 12px -10px color-mix(in srgb, var(--ui-color-text) 22%, transparent);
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
  @property({ attribute: false }) pagination?: TablePagination;
  @property({ attribute: 'selection-type' }) selectionType: 'checkbox' | 'radio' = 'checkbox';
  @property({ attribute: 'preserve-selected-row-keys', type: Boolean }) preserveSelectedRowKeys = false;
  @property({ attribute: 'sort-mode' }) sortMode: 'single' | 'multiple' = 'single';
  @property({ attribute: false }) sorts?: TableSort[];
  @property({ attribute: 'expandable', type: Boolean }) expandable = false;
  @property({ attribute: 'expand-column', type: Boolean }) expandColumn = false;
  @property({ attribute: 'expand-actions', type: Boolean }) expandActions = false;
  @property({ attribute: false }) expandedRowKeys?: Array<string | number>;
  @property({ attribute: false }) expandRender?: (row: TableRow) => unknown;
  @property({ attribute: false }) expandIconRender?: (row: TableRow, expanded: boolean) => unknown;
  @property({ attribute: false }) rowExpandable?: (row: TableRow) => boolean;
  @property({ attribute: 'editable', type: Boolean }) editable = false;
  @property({ attribute: false }) editValues?: Record<string, unknown>;
  @property({ attribute: false }) height?: number | string;
  @property({ attribute: 'sticky-header', type: Boolean }) stickyHeader = true;
  @property({ attribute: 'virtual', type: Boolean }) virtual = false;
  @property({ attribute: 'row-height', type: Number }) rowHeight = 44;
  @property({ attribute: false }) summary?: Record<string, unknown>;
  @property({ attribute: 'summary-label' }) summaryLabel = 'Summary';
  @property({ attribute: 'bordered', type: Boolean }) bordered = false;
  @property({ attribute: 'striped', type: Boolean }) striped = false;
  @property() size: TableSize = 'md';
  @property({ attribute: 'header-tone', reflect: true }) headerTone: 'plain' | 'tinted' = 'tinted';
  @property({ attribute: false }) rowClassName?: string | ((row: TableRow, index: number) => string);
  @property({ attribute: 'searchable', type: Boolean }) searchable = false;
  @property({ attribute: 'search-placeholder' }) searchPlaceholder = 'Search';
  @property({ attribute: 'search-text' }) searchText?: string;
  @property({ attribute: 'column-panel', type: Boolean }) columnPanel = false;
  @property({ attribute: 'column-draggable', type: Boolean }) columnDraggable = false;
  @property({ attribute: false }) hiddenColumnKeys?: string[];
  @property({ attribute: false }) columnOrder?: string[];
  @property() caption = '';
  @property() label = 'Data table';

  @state() private sortState: TableSort[] = [];
  @state() private filterValues: Record<string, string[]> = {};
  @state() private page = 1;
  @state() private openFilter = '';
  @state() private internalExpanded: string[] = [];
  @state() private internalSearch = '';
  @state() private internalHidden: string[] = [];
  @state() private internalOrder: string[] = [];
  @state() private editing: { key: string; column: string } | null = null;
  @state() private edited: Record<string, unknown> = {};
  @state() private openColumns = false;
  @state() private pendingFilter: string[] = [];
  @state() private scrollX = 0;
  @state() private scrollY = 0;
  @state() private viewportHeight = 0;
  @state() private dragKey = '';
  @state() private dragOverKey = '';
  @state() private resizedWidths: Record<string, number> = {};
  @state() private radioName = `d-table-${++instances}`;

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('openFilter')) {
      if (this.openFilter) document.addEventListener('pointerdown', this.onFilterDocClick);
      else document.removeEventListener('pointerdown', this.onFilterDocClick);
    }
    if (changed.has('openColumns')) {
      if (this.openColumns) document.addEventListener('pointerdown', this.onColumnsDocClick);
      else document.removeEventListener('pointerdown', this.onColumnsDocClick);
    }
    if (changed.has('editing') && this.editing) {
      requestAnimationFrame(() => {
        const input = this.renderRoot.querySelector<HTMLInputElement>('.edit-input');
        input?.focus();
        input?.select();
      });
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onFilterDocClick);
    document.removeEventListener('pointerdown', this.onColumnsDocClick);
  }

  private get sourceRows(): TableRow[] {
    return this.rows;
  }

  set dataSource(value: TableRow[]) {
    this.rows = value;
  }

  get dataSource(): TableRow[] {
    return this.rows;
  }

  get rowKey(): string {
    return this.keyField;
  }

  set rowKey(value: string) {
    this.keyField = value;
  }

  private key(row: TableRow): string {
    return String(row[this.keyField] ?? row.id ?? '');
  }

  private valueFor(row: TableRow, column: TableColumn): unknown {
    return row[column.key];
  }

  private topColumns(): TableColumn[] {
    const order = this.columnOrder ?? this.internalOrder;
    const columns = [...this.columns];
    if (order.length) {
      const rank = new Map(order.map((key, index) => [key, index]));
      columns.sort((a, b) => (rank.get(a.key) ?? 999) - (rank.get(b.key) ?? 999));
    }
    const hidden = new Set(this.hiddenColumnKeys ?? this.internalHidden);
    return columns.filter((column) => !hidden.has(column.key) && !column.hidden);
  }

  private leafColumns(): LeafColumn[] {
    const out: LeafColumn[] = [];
    const walk = (list: TableColumn[], parentLabel?: string): void => {
      list.forEach((column) => {
        if (column.children?.length) walk(column.children, column.label);
        else out.push({ ...column, parentLabel });
      });
    };
    walk(this.topColumns());
    return out;
  }

  private hasGroups(): boolean {
    return this.topColumns().some((column) => Boolean(column.children?.length));
  }

  private hasTreeData(rows: TableRow[] = this.sourceRows): boolean {
    return rows.some((row) => (row.children?.length ?? 0) > 0 || this.hasTreeData(row.children ?? []));
  }

  private columnWidth(column: TableColumn): number {
    return this.resizedWidths[column.key] ?? column.width ?? 140;
  }

  private leftFixedCount(): number {
    let count = 0;
    for (const column of this.leafColumns()) {
      if (column.fixed === 'left') count += 1;
      else break;
    }
    return count;
  }

  private rightFixedCount(): number {
    const columns = this.leafColumns();
    let count = 0;
    for (let index = columns.length - 1; index >= 0; index -= 1) {
      if (columns[index].fixed === 'right') count += 1;
      else break;
    }
    return count;
  }

  private fixedOffsets(): { left: Map<string, number>; right: Map<string, number> } {
    const left = new Map<string, number>();
    let offset = (this.expandColumnActive() ? 44 : 0) + (this.selectable || this.selectionType === 'radio' ? 44 : 0);
    const columns = this.leafColumns();
    const leftCount = this.leftFixedCount();
    columns.slice(0, leftCount).forEach((column) => {
      left.set(column.key, offset);
      offset += this.columnWidth(column);
    });
    const right = new Map<string, number>();
    let rightOffset = 44;
    const rightCount = this.rightFixedCount();
    columns.slice(columns.length - rightCount).reverse().forEach((column) => {
      right.set(column.key, rightOffset);
      rightOffset += this.columnWidth(column);
    });
    return { left, right };
  }

  private activeSorts(): TableSort[] {
    return this.sorts ?? this.sortState;
  }

  private sortDirection(key: string): TableSortDirection | '' {
    return this.activeSorts().find((sort) => sort.key === key)?.direction ?? '';
  }

  private sortRank(key: string): number {
    return this.activeSorts().findIndex((sort) => sort.key === key) + 1;
  }

  private activeExpanded(): Array<string | number> {
    return this.expandedRowKeys ?? this.internalExpanded;
  }

  private expandedSet(): Set<string> {
    return new Set(this.activeExpanded().map(String));
  }

  private selectedSet(): Set<string> {
    return new Set(this.selectedKeys.map(String));
  }

  private searchValue(): string {
    return (this.searchText ?? this.internalSearch).trim().toLowerCase();
  }

  private columnFilters(column: TableColumn): string[] {
    if (column.filteredValue) return column.filteredValue;
    const multi = this.filterValues[column.key];
    if (multi?.length) return multi;
    const legacy = this.filters[column.key];
    return legacy ? [legacy] : [];
  }

  private rowMatchesSearch(row: TableRow, columns: LeafColumn[]): boolean {
    const query = this.searchValue();
    if (!query) return true;
    return columns.some((column) => String(this.valueFor(row, column) ?? '').toLowerCase().includes(query));
  }

  private filteredRows(): TableRow[] {
    const columns = this.leafColumns();
    const query = this.searchValue();
    const filter = (row: TableRow): boolean => {
      const matchesFilter = columns.every((column) => {
        if (!column.filter?.length) return true;
        const active = this.columnFilters(column);
        if (!active.length) return true;
        return active.includes(String(this.valueFor(row, column) ?? ''));
      });
      if (!matchesFilter) return false;
      if (query && !this.rowMatchesSearch(row, columns)) {
        const children = Array.isArray(row.children) ? row.children : [];
        return children.some((child) => filter(child));
      }
      return true;
    };
    const rows = this.sourceRows.filter(filter);
    const sorts = this.activeSorts();
    if (!sorts.length) return rows;
    const directionOf = (sort: TableSort): number => (sort.direction === 'asc' ? 1 : -1);
    const compare = (a: TableRow, b: TableRow): number => {
      for (const sort of sorts) {
        const column = columns.find((item) => item.key === sort.key);
        if (!column) continue;
        const left = this.valueFor(a, column);
        const right = this.valueFor(b, column);
        let result = 0;
        if (typeof left === 'number' && typeof right === 'number') result = left - right;
        else result = String(left ?? '').localeCompare(String(right ?? ''), undefined, { numeric: true });
        if (result !== 0) return result * directionOf(sort);
      }
      return 0;
    };
    return rows.sort(compare);
  }

  private pageConfig(): { enabled: boolean; current: number; pageSize: number; pageSizes: number[]; total?: number; remote: boolean; showSizeChanger: boolean } {
    const config = this.pagination;
    const enabled = Boolean(config) || this.paginated;
    const pageSize = Math.max(1, config?.pageSize ?? this.pageSize);
    const pageSizes = config?.pageSizes ?? this.pageSizes;
    return {
      enabled,
      current: Math.max(1, config?.current ?? this.page),
      pageSize,
      pageSizes,
      total: config?.total,
      remote: Boolean(config?.remote),
      showSizeChanger: config?.showSizeChanger ?? pageSizes.length > 1,
    };
  }

  private pageRows(): { rows: TableRow[]; total: number; pages: number; current: number; pageSize: number; start: number; end: number; remote: boolean } {
    const filtered = this.filteredRows();
    const config = this.pageConfig();
    if (!config.enabled) {
      return { rows: filtered, total: filtered.length, pages: 1, current: 1, pageSize: filtered.length || config.pageSize, start: filtered.length ? 1 : 0, end: filtered.length, remote: false };
    }
    const total = config.remote ? Math.max(0, config.total ?? filtered.length) : filtered.length;
    const pages = Math.max(1, Math.ceil(total / Math.max(1, config.pageSize)) || 1);
    const current = Math.min(config.current, pages);
    const rows = config.remote ? filtered : filtered.slice((current - 1) * config.pageSize, current * config.pageSize);
    const start = total === 0 ? 0 : (current - 1) * config.pageSize + 1;
    const end = Math.min(total, current * config.pageSize);
    return { rows, total, pages, current, pageSize: config.pageSize, start, end, remote: config.remote };
  }

  private flatRows(rows: TableRow[]): FlatRow[] {
    const expanded = this.expandedSet();
    const out: FlatRow[] = [];
    const walk = (list: TableRow[], depth: number): void => {
      list.forEach((row) => {
        const key = this.key(row);
        const children = Array.isArray(row.children) ? row.children : [];
        out.push({ row, key, depth, hasChildren: children.length > 0 });
        if (children.length && expanded.has(key)) walk(children, depth + 1);
      });
    };
    walk(rows, 0);
    return out;
  }

  private toggleSort(column: TableColumn): void {
    if (!column.sortable) return;
    const current = this.activeSorts();
    const existing = current.find((sort) => sort.key === column.key);
    const nextDirection: TableSortDirection | '' =
      existing?.direction === 'asc' ? 'desc' : existing?.direction === 'desc' ? '' : 'asc';
    let next = current.filter((sort) => sort.key !== column.key);
    if (nextDirection) {
      const entry: TableSort = { key: column.key, direction: nextDirection };
      next = this.sortMode === 'multiple' ? [...next, entry] : [entry];
    } else if (this.sortMode !== 'multiple') {
      next = [];
    }
    if (!this.sorts) this.sortState = next;
    this.page = 1;
    this.emit('d-sort', {
      key: nextDirection ? column.key : '',
      direction: nextDirection,
      sorts: next,
    });
  }

  private applyFilter(column: TableColumn, values: string[]): void {
    const controlled = column.filteredValue !== undefined;
    if (!controlled) {
      if (column.filterMultiple) {
        this.filterValues = { ...this.filterValues, [column.key]: values };
      } else {
        this.filters = { ...this.filters, [column.key]: values[0] ?? '' };
      }
    }
    this.page = 1;
    this.openFilter = '';
    this.emit('d-filter', {
      key: column.key,
      value: values[0] ?? '',
      values,
      filters: { ...this.filters, [column.key]: values[0] ?? '' },
    });
  }

  private closeFilter = (): void => {
    if (!this.openFilter) return;
    this.openFilter = '';
  };

  private onFilterDocClick = (event: Event): void => {
    const path = event.composedPath?.() ?? [];
    if (!path.some((node) => (node as HTMLElement).classList?.contains('filter-area'))) this.closeFilter();
  };

  private closeColumns = (): void => {
    if (!this.openColumns) return;
    this.openColumns = false;
  };

  private onColumnsDocClick = (event: Event): void => {
    const path = event.composedPath?.() ?? [];
    if (!path.some((node) => (node as HTMLElement).classList?.contains('column-area'))) this.closeColumns();
  };

  private toggleColumn(column: TableColumn, visible: boolean): void {
    const hidden = new Set(this.hiddenColumnKeys ?? this.internalHidden);
    if (visible) hidden.delete(column.key);
    else hidden.add(column.key);
    if (hidden.size >= this.columns.length) return;
    const next = [...hidden];
    if (!this.hiddenColumnKeys) this.internalHidden = next;
    this.emit('d-column-change', { hiddenKeys: next, order: this.columnOrder ?? this.internalOrder });
  }

  private moveColumn(column: TableColumn, delta: number): void {
    const order = [...(this.columnOrder ?? this.internalOrder)];
    const keys = this.columns.map((item) => item.key);
    const current = order.length ? order : keys;
    const index = current.indexOf(column.key);
    const target = index + delta;
    if (index < 0 || target < 0 || target >= current.length) return;
    const next = [...current];
    [next[index], next[target]] = [next[target], next[index]];
    if (!this.columnOrder) this.internalOrder = next;
    this.emit('d-column-change', { hiddenKeys: this.hiddenColumnKeys ?? this.internalHidden, order: next });
  }

  private dropColumn(target: TableColumn): void {
    if (!this.dragKey || this.dragKey === target.key) {
      this.dragKey = '';
      this.dragOverKey = '';
      return;
    }
    const order = [...(this.columnOrder ?? this.internalOrder)];
    const keys = order.length ? order : this.columns.map((column) => column.key);
    const from = keys.indexOf(this.dragKey);
    const to = keys.indexOf(target.key);
    if (from < 0 || to < 0) return;
    const next = [...keys];
    next.splice(from, 1);
    next.splice(to, 0, this.dragKey);
    if (!this.columnOrder) this.internalOrder = next;
    this.emit('d-column-order', { order: next });
    this.dragKey = '';
    this.dragOverKey = '';
  }

  private toggleExpanded(key: string): void {
    const expanded = this.expandedSet();
    const isOpen = expanded.has(key);
    if (isOpen) expanded.delete(key);
    else expanded.add(key);
    const next = [...expanded];
    if (!this.expandedRowKeys) this.internalExpanded = next;
    this.emit('d-expand', { key, expanded: !isOpen, expandedKeys: next });
  }

  private expandColumnActive(): boolean {
    return this.expandable && this.expandColumn;
  }

  private allRows(rows: TableRow[]): TableRow[] {
    return rows.flatMap((row) => [row, ...this.allRows(row.children ?? [])]);
  }

  private expandableRowKeys(): string[] {
    return this.allRows(this.pageRows().rows)
      .filter((row) => (this.rowExpandable ? this.rowExpandable(row) : true))
      .map((row) => this.key(row));
  }

  /** Expand every expandable detail row on the current page. */
  expandAll(): void {
    this.setAllExpanded(true);
  }

  /** Collapse every detail row. */
  collapseAll(): void {
    this.setAllExpanded(false);
  }

  private setAllExpanded(open: boolean): void {
    if (!this.expandable) return;
    const next = open ? this.expandableRowKeys() : [];
    if (!this.expandedRowKeys) this.internalExpanded = next;
    this.emit('d-expand-all', { expanded: open, expandedKeys: next });
  }

  private expandIcon(row: TableRow, isExpanded: boolean) {
    if (this.expandIconRender) return this.expandIconRender(row, isExpanded);
    return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>`;
  }

  private expandToggle(row: TableRow, key: string, isExpanded: boolean, canExpand: boolean) {
    if (!this.expandable) return nothing;
    if (!canExpand) {
      return html`<button
        type="button"
        class="expand-toggle"
        disabled
        aria-label=${`No details for ${key}`}
        aria-disabled="true"
        title="No details"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>
      </button>`;
    }
    return html`<button
      type="button"
      class="expand-toggle"
      aria-label=${`${isExpanded ? 'Collapse' : 'Expand'} details ${key}`}
      aria-expanded=${isExpanded ? 'true' : 'false'}
      title=${isExpanded ? 'Collapse details' : 'Expand details'}
      @click=${() => this.toggleExpanded(key)}
    >
      ${this.expandIcon(row, isExpanded)}
    </button>`;
  }

  private expandHeader(allExpanded: boolean) {
    if (!this.expandActions) return html`<span class="sr-only">Details</span>`;
    const label = allExpanded ? 'Collapse all details on this page' : 'Expand all details on this page';
    return html`<button
      type="button"
      class="expand-toggle expand-all"
      aria-label=${label}
      aria-expanded=${allExpanded ? 'true' : 'false'}
      title=${label}
      @click=${() => this.setAllExpanded(!allExpanded)}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m7 9 5 5 5-5"></path>
        <path d="m7 4 5 5 5-5"></path>
      </svg>
    </button>`;
  }

  private toggleRow(key: string, checked: boolean): void {
    if (this.selectionType === 'radio') {
      this.selectedKeys = checked ? [key] : [];
    } else {
      const set = new Set(this.selectedKeys.map(String));
      if (checked) set.add(key);
      else set.delete(key);
      this.selectedKeys = [...set];
    }
    this.emit('d-selection-change', { keys: this.selectedKeys, selectedRows: this.sourceRows.filter((row) => this.selectedKeys.map(String).includes(this.key(row))) });
  }

  private toggleAll(checked: boolean, rows: TableRow[] = this.pageRows().rows): void {
    const keys = rows.map((row) => this.key(row));
    if (this.selectionType === 'radio') return;
    if (checked) {
      this.selectedKeys = this.preserveSelectedRowKeys
        ? [...new Set([...this.selectedKeys.map(String), ...keys])]
        : keys;
    } else {
      this.selectedKeys = this.preserveSelectedRowKeys
        ? this.selectedKeys.filter((key) => !keys.includes(String(key)))
        : [];
    }
    this.emit('d-selection-change', { keys: this.selectedKeys, selectedRows: this.sourceRows.filter((row) => this.selectedKeys.map(String).includes(this.key(row))) });
  }

  private goPage(next: number, pages: number): void {
    const page = Math.max(1, Math.min(pages, next));
    if (page === this.pageConfig().current) return;
    if (!this.pagination?.current) this.page = page;
    this.emit('d-page-change', { page, pageSize: this.pageConfig().pageSize, total: this.pageRows().total });
    this.scrollY = 0;
    this.renderRoot.querySelector('.wrap')?.scrollTo({ top: 0 });
  }

  private changePageSize(size: number): void {
    if (!this.pagination?.pageSize) this.pageSize = size;
    this.page = 1;
    this.emit('d-page-change', { page: 1, pageSize: size, total: this.pageRows().total });
  }

  private startResize(event: PointerEvent, key: string): void {
    if (!this.resizable) return;
    const th = (event.currentTarget as HTMLElement).closest('th');
    if (!th) return;
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = th.getBoundingClientRect().width;
    const index = this.leafColumns().findIndex((column) => column.key === key);
    const cols = this.renderRoot.querySelectorAll('col[data-col]');
    const target = [...cols].find((col) => (col as HTMLElement).dataset.col === key) as HTMLElement | undefined;
    let latest = startWidth;
    const move = (moveEvent: PointerEvent): void => {
      latest = Math.round(Math.max(72, startWidth + moveEvent.clientX - startX));
      if (target) target.style.width = `${latest}px`;
    };
    const up = (): void => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      this.resizedWidths = { ...this.resizedWidths, [key]: latest };
      this.emit('d-column-resize', { index, key, width: `${latest}px`, widthPx: latest });
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  }

  private onRowMenu(event: MouseEvent, row: TableRow): void {
    this.emit('d-row-menu', { key: this.key(row), row, x: event.clientX, y: event.clientY });
  }

  private focusRow(index: number): void {
    const rows = this.renderRoot.querySelectorAll<HTMLElement>('tbody tr[data-row]');
    if (!rows.length) return;
    rows[Math.max(0, Math.min(rows.length - 1, index))]?.focus();
  }

  private onRowKey(event: KeyboardEvent, row: TableRow, index: number): void {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.focusRow(index + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.focusRow(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.focusRow(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.focusRow(this.renderRoot.querySelectorAll('tbody tr[data-row]').length - 1);
    } else if ((this.selectable || this.selectionType === 'radio') && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      const key = this.key(row);
      this.toggleRow(key, !this.selectedSet().has(key));
    } else if ((event.key === 'ArrowRight' || event.key === 'ArrowLeft') && Array.isArray(row.children) && row.children.length) {
      event.preventDefault();
      const open = this.expandedSet().has(this.key(row));
      if (event.key === 'ArrowRight' && !open) this.toggleExpanded(this.key(row));
      if (event.key === 'ArrowLeft' && open) this.toggleExpanded(this.key(row));
    }
  }

  private startEdit(row: TableRow, column: TableColumn): void {
    if (!this.isEditable(column)) return;
    this.editing = { key: this.key(row), column: column.key };
  }

  private isEditable(column: TableColumn): boolean {
    if (column.editable === false) return false;
    return column.editable === true || this.editable;
  }

  private editValue(row: TableRow, column: TableColumn): unknown {
    const key = `${this.key(row)}:${column.key}`;
    return this.editValues && key in this.editValues ? this.editValues[key] : this.edited[key] ?? this.valueFor(row, column);
  }

  private commitEdit(row: TableRow, column: TableColumn, value: string): void {
    const key = this.key(row);
    if (!this.editing || this.editing.key !== key || this.editing.column !== column.key) return;
    const slot = `${key}:${column.key}`;
    this.edited = { ...this.edited, [slot]: value };
    this.editing = null;
    this.emit('d-cell-edit', { key, column: column.key, value, row });
  }

  private onEditKey(event: KeyboardEvent, row: TableRow, column: TableColumn): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.commitEdit(row, column, (event.target as HTMLInputElement).value);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.editing = null;
    }
  }

  private onScroll = (event: Event): void => {
    const wrap = event.currentTarget as HTMLElement;
    this.scrollX = wrap.scrollLeft;
    this.scrollY = wrap.scrollTop;
    this.viewportHeight = wrap.clientHeight;
  };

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

  private cellContent(row: TableRow, column: LeafColumn, rowIndex: number): unknown {
    if (this.editing && this.editing.key === this.key(row) && this.editing.column === column.key) {
      return html`<input
        class="edit-input"
        aria-label=${column.label}
        .value=${String(this.editValue(row, column) ?? '')}
        @keydown=${(event: KeyboardEvent) => this.onEditKey(event, row, column)}
        @blur=${(event: FocusEvent) => this.commitEdit(row, column, (event.target as HTMLInputElement).value)}
      />`;
    }
    const value = this.editValue(row, column);
    const rendered = column.render ? column.render(value, row, rowIndex) : value;
    const text = rendered === undefined || rendered === null || rendered === '' ? '—' : rendered;
    return column.ellipsis
      ? html`<span class="cell-ellipsis" title=${String(value ?? '')}>${text}</span>`
      : text;
  }

  private fixedClass(column: LeafColumn): string {
    if (!column.fixed || this.hasGroups()) return '';
    return column.fixed === 'left' ? 'fixed-left' : 'fixed-right';
  }

  private fixedStyle(column: LeafColumn): string {
    if (!column.fixed || this.hasGroups()) return '';
    const offsets = this.fixedOffsets();
    const value = column.fixed === 'left' ? offsets.left.get(column.key) : offsets.right.get(column.key);
    return value === undefined ? '' : `${column.fixed}:${value}px`;
  }

  private edgeShadow(column: LeafColumn, direction: 'left' | 'right'): boolean {
    if (!column.fixed || this.hasGroups()) return false;
    const wrap = this.renderRoot.querySelector('.wrap') as HTMLElement | null;
    if (!wrap) return false;
    const max = wrap.scrollWidth - wrap.clientWidth;
    if (direction === 'left') {
      const columns = this.leafColumns().filter((item) => item.fixed === 'left');
      return this.scrollX > 1 && columns[columns.length - 1]?.key === column.key;
    }
    const columns = this.leafColumns().filter((item) => item.fixed === 'right');
    return this.scrollX < max - 1 && columns[0]?.key === column.key;
  }

  private rowClass(row: TableRow, index: number): string {
    const custom = typeof this.rowClassName === 'function' ? this.rowClassName(row, index) : this.rowClassName ?? '';
    return custom;
  }

  private virtualWindow(total: number): { start: number; end: number; top: number; bottom: number } {
    if (!this.virtual || total === 0) return { start: 0, end: total, top: 0, bottom: 0 };
    const height = this.viewportHeight || (typeof this.height === 'number' ? this.height : 440);
    const rowHeight = Math.max(24, this.rowHeight);
    const visible = Math.ceil(height / rowHeight) + 6;
    const start = Math.max(0, Math.min(total - 1, Math.floor(this.scrollY / rowHeight) - 3));
    const end = Math.min(total, start + visible);
    return { start, end, top: start * rowHeight, bottom: Math.max(0, (total - end) * rowHeight) };
  }

  override render() {
    const pageInfo = this.pageRows();
    const columns = this.leafColumns();
    const topColumns = this.topColumns();
    const groups = this.hasGroups();
    const flat = this.flatRows(pageInfo.rows);
    const expanded = this.expandedSet();
    const selected = this.selectedSet();
    const selectable = this.selectable || this.selectionType === 'radio';
    const expandColumn = this.expandColumnActive();
    const totalColumns = columns.length + (selectable ? 1 : 0) + (expandColumn ? 1 : 0) + 1;
    const expandableKeys = expandColumn ? this.expandableRowKeys() : [];
    const allExpanded = expandableKeys.length > 0 && expandableKeys.every((key) => expanded.has(key));
    const virtualActive = this.virtual && !groups && !this.expandable && !flat.some((item) => item.hasChildren);
    const window = this.virtualWindow(flat.length);
    const visibleRows = virtualActive ? flat.slice(window.start, window.end) : flat;
    const allSelected = pageInfo.rows.length > 0 && pageInfo.rows.every((row) => selected.has(this.key(row)));
    const someSelected = pageInfo.rows.some((row) => selected.has(this.key(row)));
    const wrapStyle = this.height
      ? `height:${typeof this.height === 'number' ? `${this.height}px` : this.height};max-height:none;`
      : '';

    return html`
      <div class="card" part="card">
        ${this.selectedKeys.length
          ? html`<div class="batch" part="batch">
              <strong>${this.selectedKeys.length} ${this.countSuffix}</strong>
              <slot name="batch"></slot>
              <span class="spacer"></span>
              <button type="button" @click=${() => this.toggleAll(false, this.sourceRows)}>${this.clearLabel}</button>
            </div>`
          : nothing}
        ${this.searchable || this.columnPanel || this.hasToolbar()
          ? html`<div class="toolbar" part="toolbar">
              <slot name="toolbar"></slot>
              <span class="spacer"></span>
              ${this.searchable
                ? html`<label class="search" part="search">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
                    <input
                      type="search"
                      aria-label=${this.label || this.searchPlaceholder}
                      placeholder=${this.searchPlaceholder}
                      .value=${this.searchText ?? this.internalSearch}
                      @input=${(event: Event) => {
                        const value = (event.target as HTMLInputElement).value;
                        if (this.searchText === undefined) this.internalSearch = value;
                        this.page = 1;
                        this.emit('d-search', { value });
                      }}
                    />
                  </label>`
                : nothing}
              ${this.columnPanel
                ? html`<span class="column-area">
                    <button
                      type="button"
                      class="toolbar-button"
                      aria-haspopup="dialog"
                      aria-expanded=${this.openColumns ? 'true' : 'false'}
                      @click=${() => {
                        this.openColumns = !this.openColumns;
                      }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M9 4v16M15 4v16"></path></svg>
                      ${'Columns'}
                    </button>
                    ${this.openColumns
                      ? html`<div class="column-menu" role="dialog" aria-label="Column settings">
                          ${topColumns.map(
                            (column, index) => html`<div class="row">
                              <label>
                                <input
                                  type="checkbox"
                                  .checked=${!(this.hiddenColumnKeys ?? this.internalHidden).includes(column.key)}
                                  @change=${(event: Event) =>
                                    this.toggleColumn(column, (event.target as HTMLInputElement).checked)}
                                />
                                <span>${column.label}</span>
                              </label>
                              <button
                                type="button"
                                class="move"
                                aria-label=${`Move ${column.label} up`}
                                ?disabled=${index === 0}
                                @click=${() => this.moveColumn(column, -1)}
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 14 6-6 6 6"></path></svg>
                              </button>
                              <button
                                type="button"
                                class="move"
                                aria-label=${`Move ${column.label} down`}
                                ?disabled=${index === topColumns.length - 1}
                                @click=${() => this.moveColumn(column, 1)}
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 10 6 6 6-6"></path></svg>
                              </button>
                            </div>`,
                          )}
                        </div>`
                      : nothing}
                  </span>`
                : nothing}
            </div>`
          : nothing}
        <div class="wrap" part="wrap" style=${wrapStyle} ?data-height=${Boolean(this.height)} @scroll=${this.onScroll}>
          <table
            role=${this.expandable || this.hasTreeData() ? 'treegrid' : 'grid'}
            aria-label=${this.label || this.caption || 'Data table'}
            aria-rowcount=${flat.length + 1 + (groups ? 1 : 0) + (this.expandable && this.expandRender ? flat.filter((item) => expanded.has(item.key)).length : 0)}
            aria-colcount=${totalColumns}
            aria-busy=${this.loading ? 'true' : 'false'}
            class=${`${this.bordered ? 'bordered' : ''} ${this.striped ? 'striped' : ''} ${this.stickyHeader ? '' : 'no-sticky'} size-${this.size} ${this.stickyHeader && this.scrollY > 0 ? 'scrolled' : ''}`}
          >
            <caption class="sr-only">${this.caption || this.label || 'Data table'}</caption>
            <colgroup>
              ${expandColumn ? html`<col class="expand" />` : nothing}
              ${selectable ? html`<col class="check" />` : nothing}
              ${columns.map((column) => html`<col data-col=${column.key} style=${`width:${this.columnWidth(column)}px`} />`)}
              <col class="actions" />
            </colgroup>
            <thead>
              ${groups
                ? html`<tr class="groups">
                    ${expandColumn
                      ? html`<th role="columnheader" rowspan="2" class=${`expand-cell ${this.leftFixedCount() ? 'fixed-left' : ''}`} style=${this.leftFixedCount() ? 'left:0px' : ''}>
                          ${this.expandHeader(allExpanded)}
                        </th>`
                      : nothing}
                    ${selectable
                      ? html`<th role="columnheader" rowspan="2" class=${this.leftFixedCount() ? 'fixed-left' : ''} style=${this.leftFixedCount() ? `left:${expandColumn ? 44 : 0}px` : ''}>
                          ${this.selectionType === 'checkbox'
                            ? html`<input
                                class="check"
                                type="checkbox"
                                aria-label="Select all rows"
                                .checked=${allSelected}
                                .indeterminate=${someSelected && !allSelected}
                                @change=${(event: Event) =>
                                  this.toggleAll((event.target as HTMLInputElement).checked, pageInfo.rows)}
                              />`
                            : html`<span class="sr-only">Select</span>`}
                        </th>`
                      : nothing}
                    ${topColumns.map((column) =>
                      column.children?.length
                        ? html`<th role="columnheader" colspan=${column.children.length}><span class="head-label">${column.label}</span></th>`
                        : this.headCell(column, 2),
                    )}
                    <th role="columnheader" rowspan="2" class=${this.rightFixedCount() ? 'fixed-right' : ''} style=${this.rightFixedCount() ? 'right:0px' : ''}><span class="sr-only">Actions</span></th>
                  </tr>`
                : nothing}
              <tr>
                ${expandColumn && !groups
                  ? html`<th role="columnheader" class=${`expand-cell ${this.leftFixedCount() ? 'fixed-left' : ''}`} style=${this.leftFixedCount() ? 'left:0px' : ''}>
                      ${this.expandHeader(allExpanded)}
                    </th>`
                  : nothing}
                ${selectable && !groups
                  ? html`<th role="columnheader" class=${this.leftFixedCount() ? 'fixed-left' : ''} style=${this.leftFixedCount() ? `left:${expandColumn ? 44 : 0}px` : ''}>
                      ${this.selectionType === 'checkbox'
                        ? html`<input
                            class="check"
                            type="checkbox"
                            aria-label="Select all rows"
                            .checked=${allSelected}
                            .indeterminate=${someSelected && !allSelected}
                            @change=${(event: Event) =>
                              this.toggleAll((event.target as HTMLInputElement).checked, pageInfo.rows)}
                          />`
                        : html`<span class="sr-only">Select</span>`}
                    </th>`
                  : nothing}
                ${groups
                  ? topColumns.flatMap((column) =>
                      column.children?.length ? column.children.map((child) => this.headCell(child)) : [],
                    )
                  : columns.map((column) => this.headCell(column))}
                ${groups
                  ? nothing
                  : html`<th role="columnheader" class=${this.rightFixedCount() ? 'fixed-right' : ''} style=${this.rightFixedCount() ? 'right:0px' : ''}><span class="sr-only">Actions</span></th>`}
              </tr>
            </thead>
            <tbody>
              ${this.loading
                ? Array.from({ length: 6 }).map(
                    () => html`<tr>
                      ${expandColumn ? html`<td role="gridcell"></td>` : nothing}
                      ${selectable ? html`<td role="gridcell"></td>` : nothing}
                      ${columns.map(
                        (_, index) => html`<td role="gridcell"><div class="sk" style=${`width:${45 + ((index * 17) % 40)}%`}></div></td>`,
                      )}
                      <td role="gridcell"></td>
                    </tr>`,
                  )
                : nothing}
              ${!this.loading && flat.length === 0
                ? html`<tr>
                    <td role="gridcell" colspan=${totalColumns}>
                      <div class="empty" part="empty">
                        <slot name="empty">
                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                            <rect x="3" y="5" width="18" height="14" rx="3"></rect>
                            <path d="M3 10h18M9 10v9"></path>
                          </svg>
                          <div class="title">${this.emptyTitle}</div>
                          <div class="hint">${this.emptyHint}</div>
                        </slot>
                      </div>
                    </td>
                  </tr>`
                : nothing}
              ${!this.loading && virtualActive && window.top > 0
                ? html`<tr class="spacer" aria-hidden="true"><td colspan=${totalColumns} style=${`height:${window.top}px`}></td></tr>`
                : nothing}
              ${!this.loading
                ? visibleRows.map((item, rowIndex) => {
                    const { row, key, depth, hasChildren } = item;
                    const isSelected = selected.has(key);
                    const isExpanded = expanded.has(key);
                    const rowNumber = virtualActive ? window.start + rowIndex : rowIndex;
                    const canExpand = this.expandable && (this.rowExpandable ? this.rowExpandable(row) : true);
                    return html`<tr
                      role="row"
                      data-row
                      data-selected=${isSelected ? 'true' : 'false'}
                      data-key=${key}
                      class=${this.rowClass(row, rowNumber)}
                      aria-selected=${selectable ? (isSelected ? 'true' : 'false') : nothing}
                      aria-level=${hasChildren ? depth + 1 : nothing}
                      aria-expanded=${hasChildren ? (isExpanded ? 'true' : 'false') : nothing}
                      tabindex=${isSelected || (this.selectedKeys.length === 0 && rowIndex === 0) ? '0' : '-1'}
                      @keydown=${(event: KeyboardEvent) => this.onRowKey(event, row, rowNumber)}
                    >
                      ${expandColumn
                        ? html`<td role="gridcell" class=${`expand-cell ${this.leftFixedCount() ? 'fixed-left' : ''}`} style=${this.leftFixedCount() ? 'left:0px' : ''}>
                            ${this.expandToggle(row, key, isExpanded, canExpand)}
                          </td>`
                        : nothing}
                      ${selectable
                        ? html`<td role="gridcell" class=${this.leftFixedCount() ? 'fixed-left' : ''} style=${this.leftFixedCount() ? `left:${expandColumn ? 44 : 0}px` : ''}>
                            ${this.selectionType === 'radio'
                              ? html`<input
                                  class="check"
                                  type="radio"
                                  name=${this.radioName}
                                  aria-label=${`Select row ${key}`}
                                  .checked=${isSelected}
                                  @change=${() => this.toggleRow(key, true)}
                                />`
                              : html`<input
                                  class="check"
                                  type="checkbox"
                                  aria-label=${`Select row ${key}`}
                                  .checked=${isSelected}
                                  @change=${(event: Event) => this.toggleRow(key, (event.target as HTMLInputElement).checked)}
                                />`}
                          </td>`
                        : nothing}
                      ${columns.map(
                        (column, columnIndex) => html`<td
                          role="gridcell"
                          class=${`${column.align ?? ''} ${column.mono ? 'mono' : ''} ${column.className ?? ''} ${this.fixedClass(column)} ${this.edgeShadow(column, 'left') || this.edgeShadow(column, 'right') ? 'shadow' : ''}`}
                          style=${this.fixedStyle(column)}
                          @dblclick=${() => this.startEdit(row, column)}
                        >
                          ${columnIndex === 0
                            ? html`<span class="cell-inline">
                                ${hasChildren
                                  ? html`<button
                                      type="button"
                                      class="tree-toggle"
                                      aria-label=${`${isExpanded ? 'Collapse' : 'Expand'} row ${key}`}
                                      aria-expanded=${isExpanded ? 'true' : 'false'}
                                      @click=${() => this.toggleExpanded(key)}
                                    >
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>
                                    </button>`
                                  : nothing}
                                ${!expandColumn ? this.expandToggle(row, key, isExpanded, canExpand) : nothing}
                                ${this.cellContent(row, column, rowNumber)}
                              </span>`
                            : this.cellContent(row, column, rowNumber)}
                        </td>`,
                      )}
                      <td role="gridcell" class=${this.rightFixedCount() ? 'fixed-right' : ''} style=${this.rightFixedCount() ? 'right:0px' : ''}>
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
                    </tr>
                    ${this.expandable && expanded.has(key) && this.expandRender
                      ? html`<tr class="expand-row" role="row">
                          <td role="gridcell" colspan=${totalColumns}>
                            <div class="expand-content">${this.expandRender(row)}</div>
                          </td>
                        </tr>`
                      : nothing}`;
                  })
                : nothing}
              ${!this.loading && virtualActive && window.bottom > 0
                ? html`<tr class="spacer" aria-hidden="true"><td colspan=${totalColumns} style=${`height:${window.bottom}px`}></td></tr>`
                : nothing}
            </tbody>
            ${this.summary && Object.keys(this.summary).length
              ? html`<tfoot>
                  <tr>
                    ${expandColumn ? html`<td role="gridcell"></td>` : nothing}
                    ${selectable ? html`<td role="gridcell"></td>` : nothing}
                    ${columns.map(
                      (column, index) => html`<td role="gridcell" class=${column.align ?? ''}>
                        ${index === 0 ? this.summaryLabel : this.summary?.[column.key] ?? ''}
                      </td>`,
                    )}
                    <td role="gridcell"></td>
                  </tr>
                </tfoot>`
              : nothing}
          </table>
        </div>
        ${this.pageConfig().enabled
          ? html`<div class="footer" part="footer">
              <span>${pageInfo.start}–${pageInfo.end} of ${pageInfo.total}</span>
              <nav class="pages" aria-label="Table pagination">
                ${this.pageConfig().showSizeChanger
                  ? html`<select
                      aria-label="Rows per page"
                      .value=${String(pageInfo.pageSize)}
                      @change=${(event: Event) => this.changePageSize(Number((event.target as HTMLSelectElement).value))}
                    >
                      ${this.pageConfig().pageSizes.map(
                        (size) => html`<option value=${String(size)} ?selected=${size === pageInfo.pageSize}>${size} / page</option>`,
                      )}
                    </select>`
                  : nothing}
                <button
                  type="button"
                  aria-label="Previous page"
                  ?disabled=${pageInfo.current <= 1}
                  @click=${() => this.goPage(pageInfo.current - 1, pageInfo.pages)}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
                </button>
                ${this.pageList(pageInfo.pages, pageInfo.current).map((item) =>
                  item === '…'
                    ? html`<span class="ellipsis" aria-hidden="true">…</span>`
                    : html`<button
                        type="button"
                        aria-label=${`Page ${item}`}
                        aria-current=${item === pageInfo.current ? 'true' : 'false'}
                        @click=${() => this.goPage(item, pageInfo.pages)}
                      >
                        ${item}
                      </button>`,
                )}
                <button
                  type="button"
                  aria-label="Next page"
                  ?disabled=${pageInfo.current >= pageInfo.pages}
                  @click=${() => this.goPage(pageInfo.current + 1, pageInfo.pages)}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                </button>
              </nav>
            </div>`
          : nothing}
      </div>
    `;
  }

  private headCell(column: TableColumn, rowspan?: number) {
    const groups = this.hasGroups();
    return html`<th
      role="columnheader"
      scope="col"
      rowspan=${rowspan ?? nothing}
      class=${`${column.align ?? ''} ${this.fixedClass(column)} ${this.edgeShadow(column, 'left') || this.edgeShadow(column, 'right') ? 'shadow' : ''}`}
      style=${this.fixedStyle(column)}
      aria-sort=${this.sortDirection(column.key) === 'asc' ? 'ascending' : this.sortDirection(column.key) === 'desc' ? 'descending' : nothing}
      ?data-sortable=${column.sortable}
      ?data-sorted=${column.sortable && this.sortDirection(column.key) !== ''}
      draggable=${this.columnDraggable && !groups ? 'true' : nothing}
      data-key=${column.key}
      @dragstart=${() => {
        this.dragKey = column.key;
      }}
      @dragover=${(event: DragEvent) => {
        if (!this.dragKey) return;
        event.preventDefault();
        this.dragOverKey = column.key;
      }}
      @dragleave=${() => {
        if (this.dragOverKey === column.key) this.dragOverKey = '';
      }}
      @drop=${(event: DragEvent) => {
        event.preventDefault();
        this.dropColumn(column);
      }}
      @dragend=${() => {
        this.dragKey = '';
        this.dragOverKey = '';
      }}
                  >
      <div class="head ${this.dragOverKey === column.key ? 'drag-over' : ''}">
        ${column.sortable
          ? html`<button type="button" class="sort" @click=${() => this.toggleSort(column)}>
              <span class="head-label">${column.label}</span>
              <span class="sort-mark" aria-hidden="true">
                <svg viewBox="0 0 8 4" fill="currentColor" class=${this.sortDirection(column.key) === 'asc' ? 'on' : ''}><path d="M4 0 8 4H0z" /></svg>
                <svg viewBox="0 0 8 4" fill="currentColor" class=${this.sortDirection(column.key) === 'desc' ? 'on' : ''}><path d="M0 0h8L4 4z" /></svg>
              </span>
              ${this.sortMode === 'multiple' && this.activeSorts().length > 1 && this.sortRank(column.key) > 0
                ? html`<span class="sort-count" aria-hidden="true">${this.sortRank(column.key)}</span>`
                : nothing}
            </button>`
          : html`<span class="head-label">${column.label}</span>`}
        ${column.filter?.length
          ? html`<span class="filter-area">
              <button
                type="button"
                class="filter"
                aria-label=${`Filter ${column.label}`}
                aria-haspopup="menu"
                aria-expanded=${this.openFilter === column.key ? 'true' : 'false'}
                ?data-active=${this.columnFilters(column).length > 0}
                @click=${(event: MouseEvent) => {
                  event.stopPropagation();
                  if (this.openFilter === column.key) {
                    this.openFilter = '';
                  } else {
                    this.openFilter = column.key;
                    this.pendingFilter = this.columnFilters(column);
                  }
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16l-6.5 8v5.5L10.5 21v-8z" /></svg>
              </button>
              ${this.openFilter === column.key
                ? column.filterMultiple
                  ? html`<div class="filter-menu" role="menu">
                      ${column.filter.map(
                        (option) => html`<button
                          type="button"
                          role="menuitemcheckbox"
                          aria-checked=${this.pendingFilter.includes(option.value) ? 'true' : 'false'}
                          @click=${(event: MouseEvent) => {
                            event.stopPropagation();
                            const next = this.pendingFilter.includes(option.value)
                              ? this.pendingFilter.filter((value) => value !== option.value)
                              : [...this.pendingFilter, option.value];
                            this.pendingFilter = next;
                          }}
                        >
                          ${option.label}
                          ${this.pendingFilter.includes(option.value)
                            ? html`<svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7" /></svg>`
                            : nothing}
                        </button>`,
                      )}
                      <div class="filter-actions">
                        <button
                          type="button"
                          @click=${(event: MouseEvent) => {
                            event.stopPropagation();
                            this.pendingFilter = [];
                            this.applyFilter(column, []);
                          }}
                        >
                          Clear
                        </button>
                        <button
                          type="button"
                          class="apply"
                          @click=${(event: MouseEvent) => {
                            event.stopPropagation();
                            this.applyFilter(column, this.pendingFilter);
                          }}
                        >
                          Apply
                        </button>
                      </div>
                    </div>`
                  : html`<div class="filter-menu" role="menu">
                      ${[{ label: 'All', value: '' }, ...column.filter].map(
                        (option) => html`
                          <button
                            type="button"
                            role="menuitemradio"
                            aria-checked=${(this.columnFilters(column)[0] ?? '') === option.value ? 'true' : 'false'}
                            @click=${(event: MouseEvent) => {
                              event.stopPropagation();
                              this.applyFilter(column, option.value ? [option.value] : []);
                            }}
                          >
                            ${option.label}
                            ${(this.columnFilters(column)[0] ?? '') === option.value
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
          ? html`<span class="resizer" @pointerdown=${(event: PointerEvent) => this.startResize(event, column.key)}></span>`
          : nothing}
      </div>
      </th>`;
  }

  private hasToolbar(): boolean {
    return Boolean(this.querySelector('[slot="toolbar"]'));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-table': DTable;
  }
}
