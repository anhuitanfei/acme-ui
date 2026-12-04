import { html, css, nothing } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { emit, nextId } from '../internal/utils.js';

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  badge?: string | number;
}

export type TabsVariant = 'line' | 'pills';
export type TabsActivation = 'auto' | 'manual';

/**
 * `<ui-tabs>` — accessible tab list with keyboard support.
 * Panels are provided through `slot="panel-{id}"`. The list scrolls horizontally
 * inside narrow containers instead of wrapping.
 *
 * @fires ui-change - `{ value }` when the active tab changes
 */
@customElement('ui-tabs')
export class UiTabs extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }

      .tablist {
        position: relative;
        display: flex;
        align-items: stretch;
        gap: var(--ui-space-1, 4px);
        overflow-x: auto;
        overscroll-behavior-inline: contain;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
      }

      .indicator {
        position: absolute;
        z-index: 0;
        inset-inline-start: 0;
        inline-size: var(--indicator-w, 0px);
        transform: translateX(var(--indicator-x, 0px));
        pointer-events: none;
        transition:
          transform var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease),
          inline-size var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease);
      }

      .tablist::-webkit-scrollbar {
        display: none;
      }

      .tab {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--ui-space-2, 8px);
        flex: none;
        min-block-size: 2.5rem;
        padding: 0 var(--ui-space-3, 12px);
        border: 0;
        background: transparent;
        color: var(--ui-color-text-muted, #475569);
        font: inherit;
        font-size: var(--ui-text-sm, 0.875rem);
        font-weight: var(--ui-font-weight-medium, 500);
        white-space: nowrap;
        cursor: pointer;
        scroll-margin-inline: var(--ui-space-4, 16px);
        transition:
          color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          background-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease);
      }

      .tab:focus-visible {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: -2px;
        border-radius: var(--ui-radius-sm, 4px);
      }

      .tab:disabled {
        color: var(--ui-color-text-subtle, #64748b);
        opacity: 0.6;
        cursor: not-allowed;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: 1.25rem;
        block-size: 1.25rem;
        padding-inline: 0.375rem;
        border-radius: var(--ui-radius-full, 9999px);
        background: var(--ui-color-neutral-soft, #f1f5f9);
        color: var(--ui-color-text-muted, #475569);
        font-size: var(--ui-text-xs, 0.75rem);
        line-height: 1;
      }

      :host([variant='line']) .tablist {
        border-block-end: 1px solid var(--ui-color-border, #e2e8f0);
      }

      :host([variant='line']) .indicator {
        inset-block-end: 0;
        block-size: 2px;
        background: var(--ui-color-primary, #2563eb);
        border-radius: var(--ui-radius-full, 9999px);
      }

      :host([variant='line']) .tab {
        margin-block-end: -1px;
      }

      :host([variant='line']) .tab[aria-selected='true'] {
        color: var(--ui-color-primary, #2563eb);
      }

      :host([variant='pills']) .tablist {
        padding: var(--ui-space-1, 4px);
        background: var(--ui-color-surface-muted, #f8fafc);
        border-radius: var(--ui-radius-md, 12px);
      }

      :host([variant='pills']) .tab {
        border-radius: var(--ui-radius-sm, 8px);
      }

      :host([variant='pills']) .indicator {
        inset-block-start: var(--ui-space-1, 4px);
        block-size: calc(100% - var(--ui-space-2, 8px));
        background: var(--ui-color-surface, #fff);
        border-radius: var(--ui-radius-sm, 8px);
        box-shadow: var(--ui-shadow-1, 0 1px 2px rgb(15 23 42 / 0.06));
      }

      :host([variant='pills']) .tab[aria-selected='true'] {
        color: var(--ui-color-text, #0f172a);
      }

      :host([variant='pills']) .tab[aria-selected='true'] .badge {
        background: var(--ui-color-primary-soft, #eff6ff);
        color: var(--ui-color-primary, #2563eb);
      }

      .panels {
        padding-block-start: var(--ui-space-4, 16px);
        font-size: var(--ui-text-sm, 0.875rem);
        line-height: var(--ui-leading-normal, 1.6);
        color: var(--ui-color-text-muted, #475569);
      }

      .panel:focus-visible {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: 2px;
      }

      .panel[hidden] {
        display: none;
      }

      @container (max-width: 480px) {
        .tab {
          padding-inline: var(--ui-space-2, 8px);
          min-block-size: 2.75rem;
        }

        .panels {
          padding-block-start: var(--ui-space-3, 12px);
        }
      }
    `,
  ];

  private readonly uid = nextId('ui-tabs');

  @property({ type: Array }) items: TabItem[] = [];
  @property({ reflect: true }) value = '';
  @property({ reflect: true }) variant: TabsVariant = 'line';
  @property({ attribute: 'activation' }) activation: TabsActivation = 'auto';
  @property() ariaLabel = '';

  private resizeObserver?: ResizeObserver;

  private get currentId(): string {
    if (this.items.some((item) => item.id === this.value && !item.disabled)) return this.value;
    return this.items.find((item) => !item.disabled)?.id ?? '';
  }

  override render() {
    const activeId = this.currentId;
    return html`
      <div
        class="tablist"
        part="tablist"
        role="tablist"
        aria-label=${this.ariaLabel || this.t('tabs.label')}
        @keydown=${this.handleKeydown}
      >
        <span class="indicator" part="indicator" aria-hidden="true"></span>
        ${this.items.map((item) => {
          const selected = item.id === activeId;
          return html`<button
            class="tab"
            part="tab"
            type="button"
            role="tab"
            id=${`${this.uid}-tab-${item.id}`}
            aria-selected=${selected ? 'true' : 'false'}
            aria-controls=${`${this.uid}-panel-${item.id}`}
            tabindex=${selected ? '0' : '-1'}
            ?disabled=${item.disabled}
            data-value=${item.id}
            @click=${() => this.select(item)}
          >
            <span>${item.label}</span>
            ${item.badge != null
              ? html`<span class="badge" part="badge">${item.badge}</span>`
              : nothing}
          </button>`;
        })}
      </div>
      <div class="panels" part="panels">
        ${this.items.map(
          (item) => html`<div
            class="panel"
            part="panel"
            role="tabpanel"
            id=${`${this.uid}-panel-${item.id}`}
            aria-labelledby=${`${this.uid}-tab-${item.id}`}
            tabindex="0"
            ?hidden=${item.id !== activeId}
          >
            <slot name=${`panel-${item.id}`}></slot>
          </div>`,
        )}
      </div>
    `;
  }

  override firstUpdated(): void {
    this.resizeObserver = new ResizeObserver(() => this.syncIndicator());
    const list = this.shadowRoot?.querySelector('.tablist');
    if (list) {
      this.resizeObserver.observe(list);
      list.querySelectorAll('.tab').forEach((tab) => this.resizeObserver?.observe(tab));
    }
    this.syncIndicator();
  }

  override updated(): void {
    requestAnimationFrame(() => this.syncIndicator());
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
  }

  private syncIndicator() {
    const list = this.shadowRoot?.querySelector<HTMLElement>('.tablist');
    const active = list?.querySelector<HTMLElement>('.tab[aria-selected="true"]');
    const indicator = this.shadowRoot?.querySelector<HTMLElement>('.indicator');
    if (!active || !indicator) return;
    indicator.style.setProperty('--indicator-x', `${active.offsetLeft}px`);
    indicator.style.setProperty('--indicator-w', `${active.offsetWidth}px`);
  }

  private select(item: TabItem, focus = false) {
    if (item.disabled) return;
    const changed = this.value !== item.id;
    this.value = item.id;
    if (focus) {
      this.shadowRoot
        ?.querySelector<HTMLElement>(`#${this.uid}-tab-${item.id}`)
        ?.focus({ preventScroll: true });
    }
    this.scrollTabIntoView(item.id);
    if (changed) emit(this, 'ui-change', { value: item.id });
  }

  private scrollTabIntoView(id: string) {
    requestAnimationFrame(() => {
      this.shadowRoot
        ?.querySelector<HTMLElement>(`#${this.uid}-tab-${id}`)
        ?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    });
  }

  private handleKeydown(event: KeyboardEvent) {
    const enabled = this.items.filter((item) => !item.disabled);
    if (enabled.length === 0) return;
    const currentIndex = Math.max(
      enabled.findIndex((item) => item.id === this.currentId),
      0,
    );
    let nextIndex = currentIndex;
    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % enabled.length;
        break;
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + enabled.length) % enabled.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = enabled.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const next = enabled[nextIndex];
    if (this.activation === 'auto') {
      this.select(next, true);
    } else {
      this.shadowRoot
        ?.querySelector<HTMLElement>(`#${this.uid}-tab-${next.id}`)
        ?.focus({ preventScroll: true });
      this.scrollTabIntoView(next.id);
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-tabs': UiTabs;
  }
}
