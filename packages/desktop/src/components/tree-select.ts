import { css, html, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, chevronDown, sharedStyles } from '../internal/base.js';

export interface TreeSelectOption {
  id: string;
  label: string;
  children?: TreeSelectOption[];
  disabled?: boolean;
}

interface Row {
  node: TreeSelectOption;
  depth: number;
  parent?: string;
}

@customElement('d-tree-select')
export class DTreeSelect extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
        min-width: 200px;
      }
      .label {
        display: block;
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .trigger {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-2);
        width: 100%;
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        font-size: 13px;
        text-align: left;
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .trigger:hover {
        border-color: var(--ui-color-border-strong);
      }
      .trigger[aria-expanded='true'],
      .trigger:focus-visible {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      .trigger:focus-visible {
        outline: none;
      }
      :host([disabled]) .trigger {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      .value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .placeholder {
        color: var(--ui-color-text-subtle);
      }
      .chevron {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .trigger[aria-expanded='true'] .chevron {
        transform: rotate(180deg);
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 6px);
        left: 0;
        width: 100%;
        max-height: 260px;
        overflow: auto;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.99);
        }
      }
      .row {
        display: flex;
        align-items: center;
        gap: 4px;
        height: 30px;
        padding-right: 8px;
        padding-left: calc(6px + var(--depth, 0) * 16px);
        border-radius: 6px;
        font-size: 13px;
        color: var(--ui-color-text);
        cursor: default;
      }
      .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .row[aria-selected='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 9%, transparent);
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .row[data-disabled='true'] {
        opacity: 0.4;
      }
      .row:focus-visible {
        outline-offset: -2px;
      }
      .toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 16px;
        flex: none;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .toggle.open {
        transform: rotate(90deg);
      }
      .spacer {
        width: 16px;
        flex: none;
      }
      .folder {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
      }
      .text {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .check {
        flex: none;
        color: var(--ui-color-primary);
        font-size: 12px;
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `,
  ];

  @property() label = '';
  @property() placeholder = 'Select a node…';
  @property({ attribute: false }) options: TreeSelectOption[] = [];
  @property() value = '';
  @property({ type: Boolean, reflect: true }) disabled = false;

  @state() private open = false;
  @state() private expanded = new Set<string>();

  private onDocumentPointer = (event: PointerEvent) => {
    if (!event.composedPath().includes(this)) this.close();
  };

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onDocumentPointer);
  }

  private flatten(): Row[] {
    const rows: Row[] = [];
    const walk = (nodes: TreeSelectOption[], depth: number, parent?: string) => {
      nodes.forEach((node) => {
        rows.push({ node, depth, parent });
        if (node.children?.length && this.expanded.has(node.id)) walk(node.children, depth + 1, node.id);
      });
    };
    walk(this.options, 0);
    return rows;
  }

  private findLabel(nodes: TreeSelectOption[], id: string): TreeSelectOption | undefined {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = this.findLabel(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  }

  private expandAncestors(id: string) {
    const path: string[] = [];
    const walk = (nodes: TreeSelectOption[], trail: string[]): boolean => {
      for (const node of nodes) {
        if (node.id === id) {
          path.push(...trail);
          return true;
        }
        if (node.children?.length && walk(node.children, [...trail, node.id])) return true;
      }
      return false;
    };
    walk(this.options, []);
    this.expanded = new Set([...this.expanded, ...path]);
  }

  private openPanel() {
    if (this.disabled) return;
    this.open = true;
    this.expandAncestors(this.value);
    document.addEventListener('pointerdown', this.onDocumentPointer);
    requestAnimationFrame(() => {
      this.renderRoot.querySelector<HTMLElement>(`.row[data-id="${this.value}"]`)?.focus();
    });
  }

  private close() {
    if (!this.open) return;
    this.open = false;
    document.removeEventListener('pointerdown', this.onDocumentPointer);
    this.renderRoot.querySelector<HTMLElement>('.trigger')?.focus();
  }

  private toggle(id: string) {
    const next = new Set(this.expanded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.expanded = next;
  }

  private select(node: TreeSelectOption) {
    if (node.disabled) return;
    this.value = node.id;
    this.open = false;
    document.removeEventListener('pointerdown', this.onDocumentPointer);
    this.emit('d-change', { value: node.id, node });
    this.renderRoot.querySelector<HTMLElement>('.trigger')?.focus();
  }

  private focusRow(id: string) {
    requestAnimationFrame(() => {
      this.renderRoot.querySelector<HTMLElement>(`.row[data-id="${id}"]`)?.focus();
    });
  }

  private onKey(event: KeyboardEvent, rows: Row[], index: number) {
    const row = rows[index];
    if (!row) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.max(0, Math.min(rows.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)));
      this.focusRow(rows[next].node.id);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      this.focusRow(rows[event.key === 'Home' ? 0 : rows.length - 1].node.id);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (row.node.children?.length && !this.expanded.has(row.node.id)) this.toggle(row.node.id);
      else if (row.node.children?.length) this.focusRow(row.node.children[0].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (row.node.children?.length && this.expanded.has(row.node.id)) this.toggle(row.node.id);
      else if (row.parent) this.focusRow(row.parent);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.select(row.node);
    } else if (event.key === 'Escape') {
      this.close();
    }
  }

  override render() {
    const rows = this.flatten();
    const selected = this.findLabel(this.options, this.value);
    return html`
      ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      <button
        class="trigger"
        type="button"
        part="trigger"
        aria-haspopup="tree"
        aria-expanded=${this.open ? 'true' : 'false'}
        ?disabled=${this.disabled}
        @click=${() => (this.open ? this.close() : this.openPanel())}
      >
        <span class="value ${selected ? '' : 'placeholder'}">${selected?.label ?? this.placeholder}</span>
        <span class="chevron">${unsafeSVG(chevronDown(12))}</span>
      </button>
      ${this.open
        ? html`<div class="panel" role="tree" part="panel">
            ${rows.map(({ node, depth }, index) => {
              const hasChildren = Boolean(node.children?.length);
              const isOpen = this.expanded.has(node.id);
              return html`<div
                class="row"
                role="treeitem"
                data-id=${node.id}
                data-disabled=${node.disabled ? 'true' : 'false'}
                aria-level=${depth + 1}
                aria-selected=${this.value === node.id ? 'true' : 'false'}
                aria-expanded=${hasChildren ? (isOpen ? 'true' : 'false') : nothing}
                tabindex=${this.value === node.id || (!this.value && index === 0) ? 0 : -1}
                style=${`--depth:${depth}`}
                @click=${() => this.select(node)}
                @keydown=${(event: KeyboardEvent) => this.onKey(event, rows, index)}
              >
                ${hasChildren
                  ? html`<span
                      class=${`toggle ${isOpen ? 'open' : ''}`}
                      role="button"
                      tabindex="-1"
                      aria-label=${isOpen ? 'Collapse' : 'Expand'}
                      @click=${(event: MouseEvent) => {
                        event.stopPropagation();
                        this.toggle(node.id);
                      }}
                    >▸</span>`
                  : html`<span class="spacer"></span>`}
                <span class="folder">${hasChildren ? '▣' : '·'}</span>
                <span class="text">${node.label}</span>
                ${this.value === node.id ? html`<span class="check">✓</span>` : nothing}
              </div>`;
            })}
          </div>`
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-tree-select': DTreeSelect;
  }
}
