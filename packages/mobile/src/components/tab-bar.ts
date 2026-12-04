import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

export interface TabBarItem {
  id: string;
  label: string;
  icon?: string;
  badge?: string | number;
}

const iconPaths: Record<string, string> = {
  home: '<path d="M4 10.5 12 4l8 6.5V20H4z"></path><path d="M9.5 20v-6h5v6"></path>',
  search: '<circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path>',
  bell: '<path d="M6 10a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6Z"></path><path d="M10 19a2 2 0 0 0 4 0"></path>',
  user: '<circle cx="12" cy="8" r="3.5"></circle><path d="M5 20a7 7 0 0 1 14 0"></path>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"></rect><rect x="13" y="4" width="7" height="7" rx="2"></rect><rect x="4" y="13" width="7" height="7" rx="2"></rect><rect x="13" y="13" width="7" height="7" rx="2"></rect>',
  play: '<circle cx="12" cy="12" r="8.5"></circle><path d="m10 8.5 6 3.5-6 3.5z"></path>',
  library: '<path d="M5 4.5h4v15H5zM11 4.5h4v15h-4z"></path><path d="m17.5 5 2.5 13.5"></path>',
};

@customElement('m-tab-bar')
export class MTabBar extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .bar {
        display: flex;
        height: calc(var(--ui-layout-mobile-tabbar) + env(safe-area-inset-bottom, 0px));
        padding-bottom: env(safe-area-inset-bottom, 0px);
        border-top: 1px solid var(--ui-color-separator);
        background: color-mix(in srgb, var(--ui-color-grouped-bg) 86%, transparent);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
      }
      @media (prefers-reduced-transparency: reduce) {
        .bar {
          background: var(--ui-color-grouped-bg);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
      }
      .item {
        position: relative;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        min-height: 44px;
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-caption-2);
        line-height: var(--ui-leading-caption-2);
        font-weight: 500;
        letter-spacing: var(--ui-tracking-caption-2);
        transition: color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .item[aria-selected='true'] {
        color: var(--ui-color-primary);
      }
      .item:active {
        opacity: 0.6;
      }
      .icon {
        position: relative;
        display: inline-flex;
      }
      .badge {
        position: absolute;
        top: -5px;
        left: 13px;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-system-red);
        color: var(--ui-color-danger-on);
        font-size: var(--ui-text-caption-2);
        line-height: 17px;
        text-align: center;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
    `,
  ];

  @property({ attribute: false }) items: TabBarItem[] = [];
  @property() value = '';

  private choose(item: TabBarItem) {
    if (item.id === this.value) return;
    this.value = item.id;
    this.emit('m-change', { value: item.id });
  }

  override render() {
    return html`<div class="bar" role="tablist">
      ${this.items.map(
        (item) => html`<button
          class="item"
          type="button"
          role="tab"
          aria-selected=${item.id === this.value ? 'true' : 'false'}
          @click=${() => this.choose(item)}
        >
          <span class="icon">
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              ${unsafeSVG(iconPaths[item.icon ?? 'grid'] ?? iconPaths.grid)}
            </svg>
            ${item.badge !== undefined
              ? html`<span class="badge">${item.badge}</span>`
              : nothing}
          </span>
          <span>${item.label}</span>
        </button>`,
      )}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-tab-bar': MTabBar;
  }
}
