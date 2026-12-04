import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

type PageToken = number | 'gap-start' | 'gap-end';

@customElement('d-pagination')
export class DPagination extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
      }
      nav {
        display: flex;
        align-items: center;
        gap: 2px;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 28px;
        height: 28px;
        padding: 0 6px;
        border-radius: var(--ui-radius-sm);
        font-size: 12px;
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-text-muted);
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button:hover:not(:disabled):not([aria-current='page']) {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text);
      }
      button[aria-current='page'] {
        background: color-mix(in srgb, var(--ui-color-primary) 9%, transparent);
        color: var(--ui-color-primary);
        font-weight: 600;
      }
      button:disabled {
        opacity: 0.32;
      }
      button svg {
        width: 14px;
        height: 14px;
      }
      .gap {
        min-width: 20px;
        text-align: center;
        color: var(--ui-color-text-subtle);
        font-size: 12px;
      }
    `,
  ];

  @property({ type: Number }) total = 1;
  @property({ type: Number }) value = 1;
  @property({ type: Number }) siblings = 1;

  private pages(): PageToken[] {
    const total = Math.max(1, this.total);
    const current = Math.min(Math.max(1, this.value), total);
    if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
    const start = Math.max(2, current - this.siblings);
    const end = Math.min(total - 1, current + this.siblings);
    const result: PageToken[] = [1];
    if (start > 2) result.push('gap-start');
    for (let page = start; page <= end; page += 1) result.push(page);
    if (end < total - 1) result.push('gap-end');
    result.push(total);
    return result;
  }

  private go(page: number) {
    const next = Math.min(Math.max(1, page), this.total);
    if (next === this.value) return;
    this.value = next;
    this.emit('d-change', { page: next });
  }

  override render() {
    return html`
      <nav aria-label="Pagination" part="nav">
        <button type="button" aria-label="Previous page" ?disabled=${this.value <= 1} @click=${() => this.go(this.value - 1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="m14 6-6 6 6 6"></path>
          </svg>
        </button>
        ${this.pages().map((token) =>
          typeof token === 'number'
            ? html`<button
                type="button"
                aria-label=${`Page ${token}`}
                aria-current=${token === this.value ? 'page' : nothing}
                @click=${() => this.go(token)}
              >
                ${token}
              </button>`
            : html`<span class="gap" aria-hidden="true">…</span>`,
        )}
        <button type="button" aria-label="Next page" ?disabled=${this.value >= this.total} @click=${() => this.go(this.value + 1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="m10 6 6 6-6 6"></path>
          </svg>
        </button>
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-pagination': DPagination;
  }
}
