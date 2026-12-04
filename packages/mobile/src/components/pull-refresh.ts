import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-pull-refresh')
export class MPullRefresh extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        position: relative;
        overflow: hidden;
      }
      .indicator {
        position: absolute;
        inset: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 52px;
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-footnote);
        pointer-events: none;
        transform: translateY(-52px);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .indicator[data-pulling] {
        transition: none;
      }
      .spinner {
        display: grid;
        place-items: center;
        width: 20px;
        height: 20px;
        border: 2px solid var(--ui-color-fill-4);
        border-top-color: var(--ui-color-primary);
        border-radius: 50%;
      }
      .spinner[data-spin] {
        animation: spin 0.8s linear infinite;
      }
      .arrow {
        display: grid;
        place-items: center;
        width: 20px;
        height: 20px;
        color: var(--ui-color-primary);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .spinner[data-spin] {
          animation-duration: 1.6s;
        }
      }
      .viewport {
        position: relative;
        overflow-y: auto;
        max-height: var(--m-pull-height, none);
        -webkit-overflow-scrolling: touch;
      }
      .content {
        transform: translateY(var(--pull, 0px));
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
        will-change: transform;
      }
      .content[data-dragging] {
        transition: none;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Number }) threshold = 56;
  @property({ type: String, attribute: 'pull-text' }) pullText = 'Pull to refresh';
  @property({ type: String, attribute: 'release-text' }) releaseText = 'Release to refresh';
  @property({ type: String, attribute: 'loading-text' }) loadingText = 'Refreshing…';

  @state() private distance = 0;
  @state() private refreshing = false;
  @state() private dragging = false;

  private startY = 0;
  private tracking = false;

  private get viewport(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('.viewport');
  }

  private onTouchStart = (event: TouchEvent): void => {
    if (this.disabled || this.refreshing || event.touches.length !== 1) return;
    if ((this.viewport?.scrollTop ?? 0) > 0) return;
    this.startY = event.touches[0].clientY;
    this.tracking = true;
  };

  private onTouchMove = (event: TouchEvent): void => {
    if (!this.tracking) return;
    const delta = event.touches[0].clientY - this.startY;
    if (delta <= 0) {
      this.tracking = false;
      this.dragging = false;
      this.distance = 0;
      return;
    }
    if (delta > 8) event.preventDefault();
    this.dragging = true;
    const damped = Math.min(96, delta * 0.55);
    this.distance = damped;
  };

  private onTouchEnd = (): void => {
    if (!this.tracking) return;
    this.tracking = false;
    this.dragging = false;
    if (this.distance >= this.threshold) {
      this.refresh();
    } else {
      this.distance = 0;
    }
  };

  refresh(): void {
    if (this.disabled || this.refreshing) return;
    this.refreshing = true;
    this.distance = this.threshold;
    this.emit('d-refresh', {});
  }

  finish(): void {
    this.refreshing = false;
    this.distance = 0;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.tracking = false;
  }

  override render() {
    const ready = this.distance >= this.threshold;
    const label = this.refreshing ? this.loadingText : ready ? this.releaseText : this.pullText;
    return html`
      <div
        class="indicator"
        ?data-pulling=${this.dragging}
        style=${this.refreshing ? 'transform:translateY(0)' : ''}
        aria-live="polite"
      >
        ${this.refreshing
          ? html`<span class="spinner" data-spin aria-hidden="true"></span>`
          : html`
              <span
                class="arrow"
                style=${`transform:rotate(${ready ? 180 : 0}deg);opacity:${Math.min(1, this.distance / 24)}`}
                aria-hidden="true"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg>
              </span>
            `}
        <span>${label}</span>
      </div>
      <div
        class="viewport"
        @touchstart=${this.onTouchStart}
        @touchmove=${this.onTouchMove}
        @touchend=${this.onTouchEnd}
        @touchcancel=${this.onTouchEnd}
      >
        <div
          class="content"
          ?data-dragging=${this.dragging}
          style=${`--pull:${this.refreshing ? this.threshold : this.distance}px`}
        >
          <slot></slot>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-pull-refresh': MPullRefresh;
  }
}
