import { html, css, nothing } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { clamp, emit } from '../internal/utils.js';

export interface PaginationChangeDetail {
  page: number;
  pageSize: number;
  total: number;
}

type PageItem = number | 'ellipsis';

/**
 * `<ui-pagination>` — numbered pager with first/last, ellipsis and a compact
 * mobile mode (`Page x of y`) driven by a container query.
 *
 * @fires ui-change - `{ page, pageSize, total }`
 */
@customElement('ui-pagination')
export class UiPagination extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }

      .pager {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--ui-space-1, 4px);
        flex-wrap: wrap;
        font-size: var(--ui-text-sm, 0.875rem);
      }

      .pages {
        position: relative;
        display: flex;
        align-items: center;
        gap: var(--ui-space-1, 4px);
      }

      .indicator {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        inline-size: var(--page-w, 0px);
        border-radius: var(--ui-radius-md, 12px);
        background: var(--ui-color-primary, #2563eb);
        transform: translateX(var(--page-x, 0px));
        transition:
          transform var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease),
          inline-size var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease);
        pointer-events: none;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--ui-space-1, 4px);
        min-inline-size: 2.25rem;
        block-size: 2.25rem;
        padding: 0 var(--ui-space-2, 8px);
        position: relative;
        z-index: 1;
        border: 1px solid transparent;
        border-radius: var(--ui-radius-md, 12px);
        background: transparent;
        color: var(--ui-color-text, #0f172a);
        font: inherit;
        font-size: var(--ui-text-sm, 0.875rem);
        cursor: pointer;
        transition:
          background-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          border-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          transform var(--ui-duration-fast, 120ms) var(--ui-ease-spring, ease);
      }

      .btn:active:not(:disabled) {
        transform: scale(0.94);
      }

      .btn:hover:not(:disabled) {
        background: var(--ui-color-neutral-soft, #f1f5f9);
      }

      .btn:focus-visible {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: 2px;
      }

      .btn:disabled {
        color: var(--ui-color-text-subtle, #64748b);
        cursor: not-allowed;
        opacity: 0.5;
        transition: none;
      }

      .btn[aria-current='page'] {
        color: var(--ui-color-primary-on, #fff);
        font-weight: var(--ui-font-weight-semibold, 600);
      }

      .ellipsis {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: 2rem;
        color: var(--ui-color-text-subtle, #64748b);
      }

      .summary {
        display: none;
        color: var(--ui-color-text-muted, #475569);
        font-variant-numeric: tabular-nums;
      }

      @container (max-width: 480px) {
        .pages {
          display: none;
        }

        .summary {
          display: inline;
        }

        .pager {
          justify-content: space-between;
          gap: var(--ui-space-2, 8px);
        }

        .label {
          display: none;
        }

        .btn {
          min-inline-size: 2.5rem;
          block-size: 2.5rem;
        }
      }
    `,
  ];

  @property({ type: Number, reflect: true }) page = 1;
  @property({ type: Number }) pageSize = 10;
  @property({ type: Number }) total = 0;
  @property({ type: Number }) siblingCount = 1;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() ariaLabel = '';

  private resizeObserver?: ResizeObserver;

  private get pageCount(): number {
    return Math.max(1, Math.ceil(this.total / Math.max(this.pageSize, 1)));
  }

  private get current(): number {
    return clamp(this.page, 1, this.pageCount);
  }

  private get items(): PageItem[] {
    const count = this.pageCount;
    if (count <= 1) return [1];
    const current = this.current;
    const sibling = Math.max(1, this.siblingCount);
    const windowStart = Math.max(2, current - sibling);
    const windowEnd = Math.min(count - 1, current + sibling);
    const selected = new Set<number>([1, count]);
    for (let index = windowStart; index <= windowEnd; index += 1) selected.add(index);
    for (let index = 2; index <= Math.min(5, count - 1); index += 1) {
      if (current <= 3) selected.add(index);
    }
    for (let index = Math.max(2, count - 4); index <= count - 1; index += 1) {
      if (current >= count - 2) selected.add(index);
    }
    const sorted = [...selected].sort((a, b) => a - b);
    const items: PageItem[] = [];
    sorted.forEach((value, index) => {
      const previous = sorted[index - 1];
      if (previous !== undefined && value - previous > 1) items.push('ellipsis');
      items.push(value);
    });
    return items;
  }

  override render() {
    const count = this.pageCount;
    const current = this.current;
    const items = this.items;
    return html`
      <nav
        class="pager"
        part="pager"
        role="navigation"
        aria-label=${this.ariaLabel || this.t('pagination.label')}
      >
        <button
          class="btn"
          part="prev-button"
          type="button"
          aria-label=${this.t('pagination.previous')}
          ?disabled=${this.disabled || current <= 1}
          @click=${() => this.goTo(current - 1)}
        >
          <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
            <path d="M12.5 5L7.5 10l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span class="label">${this.t('pagination.previous')}</span>
        </button>
        <span class="summary" part="summary"
          >${this.t('pagination.summary', { page: current, pages: count })}</span
        >
        <div class="pages" part="pages">
          <span class="indicator" part="indicator" aria-hidden="true"></span>
          ${items.map((item) =>
            item === 'ellipsis'
              ? html`<span class="ellipsis" part="ellipsis" aria-hidden="true">…</span>`
              : html`<button
                  class="btn"
                  part="page-button"
                  type="button"
                  aria-label=${this.t('pagination.page', { page: item })}
                  aria-current=${item === current ? 'page' : nothing}
                  ?disabled=${this.disabled}
                  @click=${() => this.goTo(item)}
                  data-page=${item}
                >
                  ${item}
                </button>`,
          )}
        </div>
        <button
          class="btn"
          part="next-button"
          type="button"
          aria-label=${this.t('pagination.next')}
          ?disabled=${this.disabled || current >= count}
          @click=${() => this.goTo(current + 1)}
        >
          <span class="label">${this.t('pagination.next')}</span>
          <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
            <path d="M7.5 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </nav>
    `;
  }

  override firstUpdated(): void {
    this.resizeObserver = new ResizeObserver(() => this.syncIndicator());
    const pages = this.shadowRoot?.querySelector('.pages');
    if (pages) {
      this.resizeObserver.observe(pages);
      pages.querySelectorAll('.btn').forEach((button) => this.resizeObserver?.observe(button));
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
    const active = this.shadowRoot?.querySelector<HTMLElement>('.btn[aria-current="page"]');
    const indicator = this.shadowRoot?.querySelector<HTMLElement>('.indicator');
    if (!active || !indicator) return;
    indicator.style.setProperty('--page-x', `${active.offsetLeft}px`);
    indicator.style.setProperty('--page-w', `${active.offsetWidth}px`);
  }

  private goTo(page: number) {
    if (this.disabled) return;
    const next = clamp(page, 1, this.pageCount);
    if (next === this.current) return;
    this.page = next;
    emit<PaginationChangeDetail>(this, 'ui-change', {
      page: next,
      pageSize: this.pageSize,
      total: this.total,
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-pagination': UiPagination;
  }
}
