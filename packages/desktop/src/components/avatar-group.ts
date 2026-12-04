import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface AvatarGroupItem {
  name: string;
  src?: string;
}

@customElement('d-avatar-group')
export class DAvatarGroup extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .group {
        display: inline-flex;
        align-items: center;
        padding-left: var(--overlap);
      }
      .item {
        position: relative;
        display: inline-flex;
        margin-left: calc(var(--overlap) * -1);
        border-radius: 50%;
        box-shadow: 0 0 0 2px var(--ui-color-surface);
        transition: transform var(--ui-duration-fast) var(--ui-ease-standard),
          z-index 0s;
      }
      .item:hover,
      .item:focus-within {
        z-index: 2;
        transform: translateY(-2px);
      }
      .item :is(d-avatar) {
        pointer-events: none;
      }
      .more {
        display: inline-grid;
        place-items: center;
        width: var(--size);
        height: var(--size);
        margin-left: calc(var(--overlap) * -1);
        border-radius: 50%;
        box-shadow: 0 0 0 2px var(--ui-color-surface);
        background: var(--ui-color-surface-muted);
        color: var(--ui-color-text-muted);
        font-size: calc(var(--size) * 0.32);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
    `,
  ];

  @property({ attribute: false }) items: AvatarGroupItem[] = [];
  @property({ type: Number }) max = 4;
  @property({ type: Number }) size = 32;
  @property({ type: Number }) total = 0;

  override render() {
    const shown = this.items.slice(0, Math.max(0, this.max));
    const count = this.total || this.items.length;
    const rest = Math.max(0, count - shown.length);
    const overlap = Math.round(this.size * 0.3);
    return html`
      <div
        class="group"
        style="--size:${this.size}px;--overlap:${overlap}px"
        role="group"
        aria-label=${`${count} people`}
      >
        ${shown.map(
          (item) => html`
            <span class="item" tabindex="0" title=${item.name}>
              <d-avatar .name=${item.name} .src=${item.src ?? ''} .size=${this.size}></d-avatar>
            </span>
          `,
        )}
        ${rest > 0 ? html`<span class="more" title=${`${rest} more`}>+${rest}</span>` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-avatar-group': DAvatarGroup;
  }
}
