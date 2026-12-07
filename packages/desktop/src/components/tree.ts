import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
  disabled?: boolean;
  badge?: string;
}

interface FlatNode {
  node: TreeNode;
  depth: number;
  parent?: string;
}

@customElement('d-tree')
export class DTree extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .tree {
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 5px;
        height: 30px;
        padding-right: 8px;
        padding-left: calc(6px + var(--d-tree-depth, 0) * 18px);
        border-radius: 7px;
        cursor: default;
        font-size: 13px;
        color: var(--ui-color-text);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .row[aria-selected='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 8%, transparent);
      }
      .row[data-disabled='true'] {
        opacity: 0.4;
      }
      .row:focus-visible {
        outline-offset: -2px;
        box-shadow: none;
      }
      .toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        flex: none;
        border-radius: 5px;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .toggle:hover {
        background: color-mix(in srgb, var(--ui-color-text) 8%, transparent);
        color: var(--ui-color-text);
      }
      .toggle.open {
        transform: rotate(90deg);
      }
      .spacer {
        width: 18px;
        flex: none;
      }
      .folder {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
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
        font-size: 10px;
        line-height: 16px;
        padding: 0 6px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-surface-muted);
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .check {
        width: 14px;
        height: 14px;
        margin: 0 2px 0 1px;
        flex: none;
        accent-color: var(--ui-color-primary);
      }
      .row[draggable='true'] {
        cursor: grab;
      }
      .row[data-dragging] {
        opacity: 0.4;
      }
      .row[data-drop='before'] {
        box-shadow: inset 0 2px 0 var(--ui-color-primary);
      }
      .row[data-drop='after'] {
        box-shadow: inset 0 -2px 0 var(--ui-color-primary);
      }
    `,
  ];

  @property({ attribute: false }) items: TreeNode[] = [];
  @property({ attribute: false }) expandedKeys: string[] = [];
  @property({ attribute: 'selected-key' }) selectedKey = '';
  @property({ type: Boolean, reflect: true }) checkable = false;
  @property({ attribute: false }) checkedKeys: string[] = [];
  @property({ type: Boolean, reflect: true }) draggable = false;

  @state() private expanded = new Set<string>();
  @state() private checked = new Set<string>();
  @state() private dragId = '';
  @state() private dropTarget = { id: '', position: 'after' as 'before' | 'after' };

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('expandedKeys')) {
      this.expanded = new Set(this.expandedKeys);
    }
    if (changed.has('checkedKeys')) {
      this.checked = new Set(this.checkedKeys);
    }
  }

  private parentMap(nodes = this.items, parent?: string, map = new Map<string, string | undefined>()): Map<string, string | undefined> {
    nodes.forEach((node) => {
      map.set(node.id, parent);
      if (node.children?.length) this.parentMap(node.children, node.id, map);
    });
    return map;
  }

  private descendantIds(node: TreeNode): string[] {
    const ids: string[] = [];
    const walk = (items: TreeNode[]) => items.forEach((child) => {
      ids.push(child.id);
      if (child.children?.length) walk(child.children);
    });
    if (node.children?.length) walk(node.children);
    return ids;
  }

  private findNode(id: string, nodes = this.items): TreeNode | undefined {
    for (const node of nodes) {
      if (node.id === id) return node;
      const found = node.children?.length ? this.findNode(id, node.children) : undefined;
      if (found) return found;
    }
    return undefined;
  }

  private isIndeterminate(node: TreeNode): boolean {
    if (!this.checkable || !node.children?.length || this.checked.has(node.id)) return false;
    return this.descendantIds(node).some((id) => this.checked.has(id));
  }

  private check(node: TreeNode, on: boolean): void {
    const next = new Set(this.checked);
    const ids = [node.id, ...this.descendantIds(node)];
    ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
    const parents = this.parentMap();
    let parent = parents.get(node.id);
    while (parent) {
      const parentNode = this.findNode(parent);
      if (parentNode?.children?.length && parentNode.children.every((child) => next.has(child.id))) next.add(parent);
      else if (parent) next.delete(parent);
      parent = parents.get(parent);
    }
    this.checked = next;
    this.checkedKeys = [...next];
    this.emit('d-check', { keys: this.checkedKeys, id: node.id, checked: on, node });
  }

  private cloneTree(nodes: TreeNode[]): TreeNode[] {
    return nodes.map((node) => ({ ...node, children: node.children ? this.cloneTree(node.children) : undefined }));
  }

  private drop(dragId: string, targetId: string, position: 'before' | 'after'): void {
    if (!dragId || dragId === targetId) return;
    const dragged = this.findNode(dragId);
    const target = this.findNode(targetId);
    if (!dragged || !target || this.descendantIds(dragged).includes(targetId)) return;
    const tree = this.cloneTree(this.items);
    const remove = (list: TreeNode[]): boolean => {
      const index = list.findIndex((node) => node.id === dragId);
      if (index >= 0) {
        list.splice(index, 1);
        return true;
      }
      return list.some((node) => node.children?.length ? remove(node.children) : false);
    };
    remove(tree);
    const insert = (list: TreeNode[]): boolean => {
      const index = list.findIndex((node) => node.id === targetId);
      if (index >= 0) {
        list.splice(position === 'before' ? index : index + 1, 0, dragged);
        return true;
      }
      return list.some((node) => node.children?.length ? insert(node.children) : false);
    };
    insert(tree);
    this.items = tree;
    this.emit('d-drop', { dragId, targetId, position });
  }

  private flatten(): FlatNode[] {
    const out: FlatNode[] = [];
    const walk = (nodes: TreeNode[], depth: number, parent?: string) => {
      nodes.forEach((node) => {
        out.push({ node, depth, parent });
        if (node.children?.length && this.expanded.has(node.id)) {
          walk(node.children, depth + 1, node.id);
        }
      });
    };
    walk(this.items, 0);
    return out;
  }

  private toggle(id: string) {
    const next = new Set(this.expanded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.expanded = next;
    this.emit('d-expand', { keys: [...next] });
  }

  private select(node: TreeNode) {
    if (node.disabled) return;
    this.selectedKey = node.id;
    this.emit('d-select', { id: node.id, node });
  }

  private focusRow(id: string) {
    requestAnimationFrame(() => {
      this.renderRoot.querySelector<HTMLElement>(`[data-id="${id}"]`)?.focus();
    });
  }

  private onKey(event: KeyboardEvent, flat: FlatNode[], index: number) {
    const current = flat[index];
    if (!current) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.max(0, Math.min(flat.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)));
      this.focusRow(flat[next].node.id);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      this.focusRow(flat[event.key === 'Home' ? 0 : flat.length - 1].node.id);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (current.node.children?.length && !this.expanded.has(current.node.id)) this.toggle(current.node.id);
      else if (current.node.children?.length) this.focusRow(current.node.children[0].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (current.node.children?.length && this.expanded.has(current.node.id)) this.toggle(current.node.id);
      else if (current.parent) this.focusRow(current.parent);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.select(current.node);
    }
  }

  override render() {
    const flat = this.flatten();
    return html`
      <div class="tree" role="tree" aria-label="Tree" part="tree">
        ${flat.map(({ node, depth }, index) => {
          const hasChildren = Boolean(node.children?.length);
          const isOpen = this.expanded.has(node.id);
          return html`<div
            class="row"
            role="treeitem"
            data-id=${node.id}
            data-disabled=${node.disabled ? 'true' : 'false'}
            data-dragging=${this.dragId === node.id ? '' : nothing}
            data-drop=${this.dropTarget.id === node.id ? this.dropTarget.position : nothing}
            aria-level=${depth + 1}
            aria-selected=${this.selectedKey === node.id ? 'true' : 'false'}
            aria-expanded=${hasChildren ? (isOpen ? 'true' : 'false') : nothing}
            aria-checked=${this.checkable ? (this.checked.has(node.id) ? 'true' : this.isIndeterminate(node) ? 'mixed' : 'false') : nothing}
            draggable=${this.draggable ? 'true' : 'false'}
            tabindex=${this.selectedKey === node.id || (!this.selectedKey && index === 0) ? 0 : -1}
            style=${`--d-tree-depth:${depth}`}
            @click=${() => this.select(node)}
            @keydown=${(event: KeyboardEvent) => this.onKey(event, flat, index)}
            @dragstart=${(event: DragEvent) => {
              if (!this.draggable || node.disabled) return;
              this.dragId = node.id;
              event.dataTransfer?.setData('text/plain', node.id);
              if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
            }}
            @dragover=${(event: DragEvent) => {
              if (!this.draggable || !this.dragId || this.dragId === node.id) return;
              event.preventDefault();
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              this.dropTarget = {
                id: node.id,
                position: event.clientY < rect.top + rect.height / 2 ? 'before' : 'after',
              };
            }}
            @dragleave=${() => {
              if (this.dropTarget.id === node.id) this.dropTarget = { id: '', position: 'after' };
            }}
            @drop=${(event: DragEvent) => {
              if (!this.draggable) return;
              event.preventDefault();
              const position = this.dropTarget.id === node.id ? this.dropTarget.position : 'after';
              this.drop(this.dragId, node.id, position);
              this.dragId = '';
              this.dropTarget = { id: '', position: 'after' };
            }}
            @dragend=${() => {
              this.dragId = '';
              this.dropTarget = { id: '', position: 'after' };
            }}
          >
            ${this.checkable
              ? html`<input
                  class="check"
                  type="checkbox"
                  aria-label=${`Check ${node.label}`}
                  .checked=${this.checked.has(node.id)}
                  .indeterminate=${this.isIndeterminate(node)}
                  ?disabled=${node.disabled}
                  @click=${(event: MouseEvent) => event.stopPropagation()}
                  @change=${(event: Event) => this.check(node, (event.target as HTMLInputElement).checked)}
                />`
              : nothing}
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
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"></path></svg>
                </span>`
              : html`<span class="spacer"></span>`}
            <span class="folder">
              ${hasChildren
                ? html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"></path></svg>`
                : html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h7l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"></path><path d="M13 3.5V8h4"></path></svg>`}
            </span>
            <span class="label">${node.label}</span>
            ${node.badge ? html`<span class="badge">${node.badge}</span>` : nothing}
          </div>`;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-tree': DTree;
  }
}
