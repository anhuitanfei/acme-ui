import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-grid')
export class MGrid extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(var(--columns, 4), minmax(0, 1fr));
        border-radius: var(--ui-radius-card);
        overflow: hidden;
        background: var(--ui-color-grouped-surface);
      }
      .grid.border {
        gap: 0.5px;
        background: var(--ui-color-separator);
      }
    `,
  ];

  @property({ type: Number }) columns = 4;
  @property({ type: Boolean, reflect: true }) border = false;
  @property({ type: Boolean, reflect: true }) square = false;

  private syncSquare(): void {
    this.querySelectorAll('m-grid-item').forEach((item) => {
      item.toggleAttribute('square', this.square);
    });
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('square')) this.syncSquare();
  }

  override render() {
    return html`
      <div
        class="grid ${this.border ? 'border' : ''}"
        style=${`--columns:${Math.max(1, Math.min(6, this.columns))}`}
      >
        <slot @slotchange=${() => this.syncSquare()}></slot>
      </div>
    `;
  }
}

@customElement('m-grid-item')
export class MGridItem extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }
      .cell {
        display: flex;
        flex-direction: column;
        width: 100%;
        box-sizing: border-box;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 68px;
        padding: 10px 4px;
        border-radius: inherit;
        background: var(--ui-color-grouped-surface);
        color: var(--ui-color-label);
        text-align: center;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .cell:hover {
        background: color-mix(in srgb, var(--ui-color-label) 4%, var(--ui-color-grouped-surface));
      }
      .cell:active {
        background: var(--ui-color-fill-2);
        transform: scale(0.97);
      }
      .cell:disabled {
        opacity: 0.45;
        transform: none;
      }
      .icon {
        display: grid;
        place-items: center;
        width: 26px;
        height: 26px;
        padding: 5px;
        border-radius: 8px;
        background: var(--ui-color-primary-soft);
        color: var(--ui-color-primary);
      }
      .icon ::slotted(svg) {
        width: 100%;
        height: 100%;
      }
      .label {
        max-width: 100%;
        font-size: 11px;
        line-height: 1.2;
        color: var(--ui-color-label);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .badge {
        position: absolute;
        top: 6px;
        right: 10px;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        border-radius: 8px;
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
        font-size: 10px;
        font-weight: 600;
        line-height: 16px;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
      .wrap {
        position: relative;
        height: 100%;
      }
      :host([square]) .cell {
        aspect-ratio: 1;
        min-height: 0;
      }
    `,
  ];

  @property({ type: String }) label = '';
  @property({ type: String }) badge = '';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) square = false;

  override render() {
    return html`
      <div class="wrap">
        <button
          type="button"
          class="cell"
          ?disabled=${this.disabled}
          @click=${() => !this.disabled && this.emit('d-click', { label: this.label })}
        >
          <span class="icon" aria-hidden="true"><slot name="icon"></slot></span>
          ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
        </button>
        ${this.badge ? html`<span class="badge">${this.badge}</span>` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-grid': MGrid;
    'm-grid-item': MGridItem;
  }
}
