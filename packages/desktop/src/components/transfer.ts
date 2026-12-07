import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface TransferItem {
  key: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

@customElement('d-transfer')
export class DTransfer extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .wrap {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
        align-items: stretch;
        gap: var(--ui-space-3);
      }
      .panel {
        display: flex;
        flex-direction: column;
        min-width: 0;
        height: var(--d-transfer-height, 280px);
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
        overflow: hidden;
      }
      .panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-2);
        min-height: 38px;
        padding: 0 var(--ui-space-3);
        border-bottom: 1px solid var(--ui-color-separator);
        font-size: 12px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .panel-head span {
        color: var(--ui-color-text-subtle);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .search {
        margin: var(--ui-space-2) var(--ui-space-2) 0;
      }
      .search input {
        width: 100%;
        height: 30px;
        padding: 0 var(--ui-space-3);
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-field);
        color: var(--ui-color-text);
        font-size: 12px;
        outline: none;
      }
      .search input:focus-visible {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px var(--ui-color-focus-ring);
      }
      .list {
        flex: 1;
        overflow: auto;
        padding: var(--ui-space-1);
        scrollbar-width: thin;
      }
      .row {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        min-height: 34px;
        padding: 0 var(--ui-space-2);
        border-radius: var(--ui-radius-control);
        cursor: pointer;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .row:has(input:focus-visible) {
        box-shadow: inset 0 0 0 2px var(--ui-color-primary);
      }
      .row[data-disabled] {
        opacity: 0.45;
        cursor: default;
      }
      .row input {
        accent-color: var(--ui-color-primary);
        width: 14px;
        height: 14px;
        margin: 0;
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
        line-height: 1.35;
      }
      .text strong {
        font-size: 12px;
        font-weight: 500;
        color: var(--ui-color-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .text small {
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .empty {
        display: grid;
        place-items: center;
        flex: 1;
        color: var(--ui-color-text-subtle);
        font-size: 12px;
      }
      .actions {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: var(--ui-space-2);
      }
      .actions button {
        width: 32px;
        height: 32px;
        display: grid;
        place-items: center;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .actions button:hover:not(:disabled) {
        background: var(--ui-color-fill);
        border-color: var(--ui-color-border-strong);
      }
      .actions button:active:not(:disabled) {
        transform: scale(0.94);
      }
      .actions button:disabled {
        opacity: 0.4;
      }
      .actions svg {
        width: 14px;
        height: 14px;
      }
      @media (max-width: 640px) {
        .wrap {
          grid-template-columns: minmax(0, 1fr);
        }
        .actions {
          flex-direction: row;
          order: 1;
        }
        .panel {
          height: 210px;
        }
      }
    `,
  ];

  @property({ attribute: false }) items: TransferItem[] = [];
  @property({ attribute: false }) value: string[] = [];
  @property({ type: String, attribute: 'left-title' }) leftTitle = 'Available';
  @property({ type: String, attribute: 'right-title' }) rightTitle = 'Selected';
  @property({ attribute: 'search-placeholder' }) searchPlaceholder = 'Search';
  @property({ attribute: 'empty-text' }) emptyText = 'No items';
  @property({ type: Boolean }) searchable = true;
  @property({ type: Boolean, attribute: 'show-count' }) showCount = true;
  @property({ type: Boolean, reflect: true }) disabled = false;

  @state() private leftQuery = '';
  @state() private rightQuery = '';
  @state() private leftChecked: string[] = [];
  @state() private rightChecked: string[] = [];

  private source(): TransferItem[] {
    return this.items.filter((item) => !this.value.includes(item.key));
  }

  private target(): TransferItem[] {
    return this.items.filter((item) => this.value.includes(item.key));
  }

  private toggle(checked: string[], key: string): string[] {
    return checked.includes(key) ? checked.filter((value) => value !== key) : [...checked, key];
  }

  private move(keys: string[], toRight: boolean): void {
    if (this.disabled || keys.length === 0) return;
    const next = toRight
      ? [...this.value, ...keys.filter((key) => !this.value.includes(key))]
      : this.value.filter((key) => !keys.includes(key));
    this.value = next;
    this.leftChecked = [];
    this.rightChecked = [];
    this.emit('d-change', { value: next, moved: keys, direction: toRight ? 'right' : 'left' });
  }

  private renderPanel(
    side: 'left' | 'right',
    items: TransferItem[],
    query: string,
    checked: string[],
    title: string,
  ): unknown {
    const visible = items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));
    const selectable = visible.filter((item) => !item.disabled);
    const allChecked = selectable.length > 0 && selectable.every((item) => checked.includes(item.key));
    return html`
      <section class="panel" aria-label=${title}>
        <header class="panel-head">
          <label class="row" style="min-height:0;padding:0;gap:8px;cursor:pointer">
            <input
              type="checkbox"
              .checked=${allChecked}
              ?disabled=${this.disabled || selectable.length === 0}
              aria-label=${`${title}: select all`}
              @change=${(event: Event) => {
                const on = (event.target as HTMLInputElement).checked;
                const keys = selectable.map((item) => item.key);
                if (side === 'left') this.leftChecked = on ? keys : [];
                else this.rightChecked = on ? keys : [];
              }}
            />
            ${title}
          </label>
          ${this.showCount ? html`<span>${checked.length}/${items.length}</span>` : nothing}
        </header>
        ${this.searchable
          ? html`
              <div class="search">
                <input
                  type="search"
                  placeholder=${this.searchPlaceholder}
                  .value=${query}
                  ?disabled=${this.disabled}
                  @input=${(event: Event) => {
                    const text = (event.target as HTMLInputElement).value;
                    if (side === 'left') this.leftQuery = text;
                    else this.rightQuery = text;
                  }}
                />
              </div>
            `
          : nothing}
        ${visible.length === 0
          ? html`<div class="empty">${this.emptyText}</div>`
          : html`
              <div class="list" role="group" aria-label=${title}>
                ${visible.map(
                  (item) => html`
                    <label class="row" ?data-disabled=${item.disabled || this.disabled}>
                      <input
                        type="checkbox"
                        .checked=${checked.includes(item.key)}
                        ?disabled=${item.disabled || this.disabled}
                        @change=${() => {
                          if (side === 'left') this.leftChecked = this.toggle(this.leftChecked, item.key);
                          else this.rightChecked = this.toggle(this.rightChecked, item.key);
                        }}
                      />
                      <span class="text">
                        <strong>${item.label}</strong>
                        ${item.description ? html`<small>${item.description}</small>` : nothing}
                      </span>
                    </label>
                  `,
                )}
              </div>
            `}
      </section>
    `;
  }

  override render() {
    const left = this.source();
    const right = this.target();
    const leftMove = this.leftChecked.length > 0 && !this.disabled;
    const rightMove = this.rightChecked.length > 0 && !this.disabled;
    return html`
      <div class="wrap">
        ${this.renderPanel('left', left, this.leftQuery, this.leftChecked, this.leftTitle)}
        <div class="actions">
          <button
            type="button"
            aria-label="Move selected right"
            ?disabled=${!leftMove}
            @click=${() => this.move(this.leftChecked, true)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
          </button>
          <button
            type="button"
            aria-label="Move selected left"
            ?disabled=${!rightMove}
            @click=${() => this.move(this.rightChecked, false)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
          </button>
        </div>
        ${this.renderPanel('right', right, this.rightQuery, this.rightChecked, this.rightTitle)}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-transfer': DTransfer;
  }
}
