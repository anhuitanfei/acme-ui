import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface CollapseItem {
  id: string;
  title: string;
  content: string;
  extra?: string;
  disabled?: boolean;
}

@customElement('d-collapse')
export class DCollapse extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .wrap {
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
        overflow: hidden;
      }
      .item + .item {
        border-top: 1px solid var(--ui-color-separator);
      }
      .head {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        width: 100%;
        min-height: 42px;
        padding: 0 var(--ui-space-4);
        font-size: 13px;
        font-weight: 500;
        color: var(--ui-color-text);
        text-align: left;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .head:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 3%, transparent);
      }
      .head:focus-visible {
        outline-offset: -2px;
      }
      .head:disabled {
        opacity: 0.45;
      }
      .chevron {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .head[aria-expanded='true'] .chevron {
        transform: rotate(90deg);
      }
      .title {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .extra {
        flex: none;
        font-size: 12px;
        font-weight: 400;
        color: var(--ui-color-text-subtle);
      }
      .region {
        display: grid;
        grid-template-rows: 0fr;
        transition: grid-template-rows var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .region.open {
        grid-template-rows: 1fr;
      }
      .inner {
        overflow: hidden;
      }
      .body {
        padding: 0 var(--ui-space-4) 14px calc(var(--ui-space-4) + 20px);
        font-size: 13px;
        line-height: 1.6;
        color: var(--ui-color-text-muted);
      }
      @media (prefers-reduced-motion: reduce) {
        .region {
          transition: none;
        }
      }
    `,
  ];

  @property({ attribute: false }) items: CollapseItem[] = [];
  @property({ attribute: false }) activeKeys: string[] = [];
  @property({ type: Boolean, reflect: true }) accordion = false;

  @state() private active = new Set<string>();

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('activeKeys')) this.active = new Set(this.activeKeys);
  }

  private toggle(item: CollapseItem) {
    if (item.disabled) return;
    const next = new Set(this.active);
    if (next.has(item.id)) next.delete(item.id);
    else {
      if (this.accordion) next.clear();
      next.add(item.id);
    }
    this.active = next;
    this.activeKeys = [...next];
    this.emit('d-change', { activeKeys: this.activeKeys });
  }

  private onKey(event: KeyboardEvent, index: number) {
    const heads = Array.from(this.renderRoot.querySelectorAll<HTMLElement>('.head:not(:disabled)'));
    const current = heads.indexOf(event.target as HTMLElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.max(0, Math.min(heads.length - 1, current + (event.key === 'ArrowDown' ? 1 : -1)));
      heads[next]?.focus();
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      heads[event.key === 'Home' ? 0 : heads.length - 1]?.focus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const item = this.items[index];
      if (item) this.toggle(item);
    }
  }

  override render() {
    return html`
      <div class="wrap" part="collapse">
        ${this.items.map((item, index) => {
          const open = this.active.has(item.id);
          return html`<div class="item">
            <button
              class="head"
              type="button"
              part="header"
              aria-expanded=${open ? 'true' : 'false'}
              aria-controls=${`collapse-${item.id}`}
              ?disabled=${item.disabled}
              @click=${() => this.toggle(item)}
              @keydown=${(event: KeyboardEvent) => this.onKey(event, index)}
            >
              <span class="chevron">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg>
              </span>
              <span class="title">${item.title}</span>
              ${item.extra ? html`<span class="extra">${item.extra}</span>` : nothing}
            </button>
            <div class=${`region ${open ? 'open' : ''}`} id=${`collapse-${item.id}`} role="region" aria-label=${item.title}>
              <div class="inner"><div class="body">${item.content}</div></div>
            </div>
          </div>`;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-collapse': DCollapse;
  }
}
