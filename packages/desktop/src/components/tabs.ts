import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  closable?: boolean;
  disabled?: boolean;
}

@customElement('d-tabs')
export class DTabs extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .tabs {
        position: relative;
        display: flex;
        align-items: center;
        gap: var(--ui-space-5);
        border-bottom: 1px solid var(--ui-color-border-subtle);
      }
      .tab {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 36px;
        padding: 0 1px;
        font-size: 13px;
        color: var(--ui-color-text-muted);
        white-space: nowrap;
        cursor: pointer;
        transition:
          color var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .tab:hover:not([data-disabled]) {
        color: var(--ui-color-text);
      }
      .tab[aria-selected='true'] {
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .tab[data-disabled] {
        opacity: 0.4;
        cursor: default;
      }
      .count {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text-subtle);
        font-size: 10px;
        font-variant-numeric: tabular-nums;
      }
      .tab[aria-selected='true'] .count {
        background: var(--ui-color-primary-soft);
        color: var(--ui-color-primary);
      }
      .indicator {
        position: absolute;
        bottom: -1px;
        left: 0;
        height: 2px;
        width: 0;
        border-radius: 2px;
        background: var(--ui-color-gradient-brand);
        transform: translateX(0);
        transition:
          transform var(--ui-duration-base) var(--ui-ease-standard),
          width var(--ui-duration-base) var(--ui-ease-standard);
      }
      .tabs.card {
        gap: 3px;
        padding: 3px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: 10px;
        background: var(--ui-color-surface-muted);
      }
      .tabs.card .tab {
        height: 30px;
        padding: 0 12px;
        border-radius: 7px;
      }
      .tabs.card .tab:hover:not([data-disabled]) {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .tabs.card .tab[aria-selected='true'] {
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        box-shadow: var(--ui-shadow-sm);
      }
      .tabs.card .tab[aria-selected='true'] .count {
        background: var(--ui-color-primary-soft);
        color: var(--ui-color-primary);
      }
      .tabs.card .indicator {
        display: none;
      }
      .close {
        display: grid;
        place-items: center;
        width: 16px;
        height: 16px;
        margin-right: -4px;
        padding: 0;
        border-radius: 4px;
        color: currentColor;
        opacity: 0.55;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .close:hover {
        opacity: 1;
        background: color-mix(in srgb, currentColor 14%, transparent);
      }
      .close:active {
        transform: scale(0.9);
      }
      .close svg {
        width: 9px;
        height: 9px;
      }
      .add {
        display: grid;
        place-items: center;
        width: 26px;
        height: 26px;
        padding: 0;
        border-radius: 6px;
        color: var(--ui-color-text-subtle);
      }
      .add:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .add svg {
        width: 12px;
        height: 12px;
      }
    `,
  ];

  @property({ attribute: false }) items: TabItem[] = [];
  @property() value = '';
  @property({ type: String, reflect: true }) variant: 'line' | 'card' | 'editable' = 'line';
  @property({ type: Boolean, reflect: true }) addable = false;
  @state() private indicator = { left: 0, width: 0 };

  #resize?: ResizeObserver;

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof ResizeObserver !== 'undefined') {
      this.#resize = new ResizeObserver(() => this.measure());
      this.#resize.observe(this);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#resize?.disconnect();
  }

  override updated(): void {
    this.measure();
  }

  private measure(): void {
    if (this.variant !== 'line') return;
    requestAnimationFrame(() => {
      const active = this.renderRoot.querySelector<HTMLElement>('.tab[aria-selected="true"]');
      if (!active) return;
      const left = active.offsetLeft;
      const width = active.offsetWidth;
      if (left !== this.indicator.left || width !== this.indicator.width) {
        this.indicator = { left, width };
      }
    });
  }

  private choose(item: TabItem) {
    if (item.disabled || item.id === this.value) return;
    this.value = item.id;
    this.emit('d-change', { value: item.id });
  }

  private close(item: TabItem, event: MouseEvent): void {
    event.stopPropagation();
    const closeEvent = new CustomEvent('d-close', {
      detail: { value: item.id },
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    if (!this.dispatchEvent(closeEvent)) return;
    const index = this.items.findIndex((entry) => entry.id === item.id);
    this.items = this.items.filter((entry) => entry.id !== item.id);
    if (this.value === item.id) {
      const next = this.items[Math.min(index, this.items.length - 1)];
      this.value = next?.id ?? '';
      this.emit('d-change', { value: this.value });
    }
  }

  private add(): void {
    const addEvent = new CustomEvent('d-add', {
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    if (!this.dispatchEvent(addEvent)) return;
    const next = { id: `tab-${Date.now()}`, label: 'New tab', closable: true };
    this.items = [...this.items, next];
    this.value = next.id;
    this.emit('d-change', { value: next.id });
  }

  private onKey(event: KeyboardEvent) {
    const enabled = this.items.filter((item) => !item.disabled);
    const index = enabled.findIndex((item) => item.id === this.value);
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % enabled.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + enabled.length) % enabled.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = enabled.length - 1;
    else return;
    event.preventDefault();
    const item = enabled[next];
    if (item) {
      this.choose(item);
      this.renderRoot.querySelectorAll<HTMLElement>('.tab')[next]?.focus();
    }
  }

  override render() {
    const editable = this.variant === 'editable';
    const showAdd = this.addable || editable;
    return html`
      <div
        class=${`tabs ${this.variant === 'line' ? '' : 'card'}`}
        role="tablist"
        @keydown=${this.onKey}
      >
        ${this.items.map(
          (item) => html`<div
            class="tab"
            role="tab"
            aria-selected=${item.id === this.value ? 'true' : 'false'}
            aria-disabled=${item.disabled ? 'true' : nothing}
            data-disabled=${item.disabled ? '' : nothing}
            tabindex=${item.id === this.value ? '0' : '-1'}
            @click=${() => this.choose(item)}
          >
            ${item.label}
            ${item.count !== undefined ? html`<span class="count">${item.count}</span>` : nothing}
            ${(editable || item.closable) && !item.disabled
              ? html`<button
                  type="button"
                  class="close"
                  aria-label=${`Close ${item.label}`}
                  @click=${(event: MouseEvent) => this.close(item, event)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>`
              : nothing}
          </div>`,
        )}
        ${showAdd
          ? html`<button type="button" class="add" aria-label="Add tab" @click=${this.add}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>`
          : nothing}
        <span
          class="indicator"
          aria-hidden="true"
          style=${`transform:translateX(${this.indicator.left}px);width:${this.indicator.width}px`}
        ></span>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-tabs': DTabs;
  }
}
