import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

export interface SwipeActionItem {
  id: string;
  label: string;
  tone?: 'danger' | 'neutral';
}

@customElement('m-swipe-action')
export class MSwipeAction extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        position: relative;
        overflow: hidden;
        background: var(--ui-color-surface);
      }
      .actions {
        position: absolute;
        inset: 0 0 0 auto;
        display: flex;
      }
      .action {
        width: 72px;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: #ffffff;
        background: var(--ui-color-system-red);
      }
      .action.neutral {
        background: var(--ui-color-label-2);
      }
      .action:active {
        filter: brightness(0.92);
      }
      .surface {
        position: relative;
        z-index: 1;
        transform: translateX(var(--swipe, 0px));
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
        touch-action: pan-y;
        background: var(--ui-color-surface);
      }
      .surface.dragging {
        transition: none;
      }
    `,
  ];

  @property({ attribute: false }) actions: SwipeActionItem[] = [];
  @property({ type: Boolean }) disabled = false;
  @state() private offset = 0;
  @state() private dragging = false;
  @state() private opened = false;

  #startX = 0;
  #startY = 0;
  #width = 0;
  #suppressClick = false;

  private readonly onClickCapture = (event: MouseEvent): void => {
    if (!this.#suppressClick) return;
    this.#suppressClick = false;
    event.stopPropagation();
    event.preventDefault();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('click', this.onClickCapture, true);
  }

  override disconnectedCallback(): void {
    this.removeEventListener('click', this.onClickCapture, true);
    super.disconnectedCallback();
  }

  private get max(): number {
    return this.actions.length * 72;
  }

  private start(event: PointerEvent) {
    if (this.disabled) return;
    this.#startX = event.clientX;
    this.#startY = event.clientY;
    this.#width = this.max;
    this.#suppressClick = false;
    this.dragging = true;
  }

  private move(event: PointerEvent) {
    if (!this.dragging) return;
    const dx = event.clientX - this.#startX;
    const dy = event.clientY - this.#startY;
    if (Math.abs(dy) > Math.abs(dx) && this.offset === 0) return;
    const base = this.opened ? -this.#width : 0;
    if (Math.abs(dx) > 6) {
      this.#suppressClick = true;
      event.preventDefault();
    }
    this.offset = Math.min(0, Math.max(-this.#width, base + dx));
  }

  private end() {
    if (!this.dragging) return;
    this.dragging = false;
    const threshold = this.#width * 0.3;
    this.opened = this.offset < -threshold;
    this.offset = this.opened ? -this.#width : 0;
    if (this.#suppressClick) window.setTimeout(() => (this.#suppressClick = false), 350);
  }

  private act(item: SwipeActionItem) {
    this.emit('m-action', { id: item.id });
    this.opened = false;
    this.offset = 0;
  }

  override render() {
    return html`
      <div class="actions" aria-hidden=${this.opened ? 'false' : 'true'}>
        ${this.actions.map(
          (item) => html`<button
            class=${`action ${item.tone === 'neutral' ? 'neutral' : ''}`}
            type="button"
            tabindex=${this.opened ? '0' : '-1'}
            @click=${() => this.act(item)}
          >
            ${item.label}
          </button>`,
        )}
      </div>
      <div
        class=${`surface ${this.dragging ? 'dragging' : ''}`}
        style=${`--swipe:${this.offset}px`}
        @pointerdown=${this.start}
        @pointermove=${this.move}
        @pointerup=${this.end}
        @pointercancel=${this.end}
      >
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-swipe-action': MSwipeAction;
  }
}
