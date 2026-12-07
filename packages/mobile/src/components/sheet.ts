import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, activeElementDeep, lockScroll, restoreFocus, sharedStyles, unlockScroll } from '../internal/base.js';

@customElement('m-sheet')
export class MSheet extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: contents;
      }
      :host(:not([open])) .scrim {
        display: none;
      }
      .scrim {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        display: flex;
        align-items: flex-end;
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 86%;
        max-height: 86%;
        padding-bottom: env(safe-area-inset-bottom, 0px);
        border-radius: 12px 12px 0 0;
        background: var(--ui-color-surface-raised);
        animation: sheet-up var(--ui-duration-slow) var(--ui-ease-emphasized);
        transform: translateY(var(--m-sheet-drag, 0px));
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      :host([detent='medium']) .panel {
        height: 50%;
        max-height: 50%;
      }
      .panel.dragging {
        transition: none;
      }
      .panel:focus {
        outline: none;
      }
      @keyframes sheet-up {
        from {
          transform: translateY(100%);
        }
      }
      .grabber-area {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 24px;
        flex: none;
        cursor: grab;
        touch-action: none;
      }
      .grabber {
        width: 36px;
        height: 5px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-grabber);
      }
      .head {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 20px 6px;
        flex: none;
      }
      .title {
        flex: 1;
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-headline);
        color: var(--ui-color-label);
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: -8px -8px -8px 0;
        flex: none;
        color: var(--ui-color-label-2);
      }
      .close > span {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: var(--ui-color-fill-3);
      }
      .body {
        overflow: auto;
        padding: 6px 20px 20px;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label-2);
      }
      .footer {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 0 20px 12px;
      }
      .footer:empty {
        display: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .scrim,
        .panel {
          animation: fade-in var(--ui-duration-fast) linear;
        }
        .panel,
        .panel.dragging {
          transition: none;
        }
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @property() title = '';
  @property({ reflect: true }) detent: 'medium' | 'large' = 'medium';
  @state() private dragging = false;
  @state() private offset = 0;

  #startY = 0;
  #height = 0;
  #returnFocus: HTMLElement | null = null;
  #scrollLocked = false;

  private onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  };

  private trapFocus = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    const panel = this.renderRoot.querySelector<HTMLElement>('.panel');
    if (!panel) return;
    const focusables = [
      ...panel.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((node) => node.offsetParent !== null || node === (this.renderRoot as ShadowRoot).activeElement);
    if (!focusables.length) {
      event.preventDefault();
      panel.focus();
      return;
    }
    const active = (this.renderRoot as ShadowRoot).activeElement as HTMLElement | null;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (active === first || !panel.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.offset = 0;
        this.#returnFocus = activeElementDeep();
        lockScroll();
        this.#scrollLocked = true;
        document.addEventListener('keydown', this.onKey);
        requestAnimationFrame(() => {
          this.renderRoot.querySelector<HTMLElement>('.close')?.focus();
        });
      } else {
        document.removeEventListener('keydown', this.onKey);
        if (this.#scrollLocked) {
          unlockScroll();
          this.#scrollLocked = false;
        }
        restoreFocus(this.#returnFocus);
        this.#returnFocus = null;
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this.onKey);
    if (this.#scrollLocked) {
      unlockScroll();
      this.#scrollLocked = false;
    }
  }

  private close = () => {
    this.open = false;
    this.emit('m-close', {});
  };

  private dragStart = (event: PointerEvent) => {
    const panel = this.renderRoot.querySelector<HTMLElement>('.panel');
    if (!panel) return;
    this.#startY = event.clientY;
    this.#height = panel.getBoundingClientRect().height;
    this.dragging = true;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  };

  private dragMove = (event: PointerEvent) => {
    if (!this.dragging) return;
    this.offset = Math.max(0, event.clientY - this.#startY);
  };

  private dragEnd = (event: PointerEvent) => {
    if (!this.dragging) return;
    this.dragging = false;
    const threshold = Math.max(80, this.#height * 0.3);
    if (this.offset > threshold) this.close();
    else this.offset = 0;
    const target = event.currentTarget as HTMLElement;
    if (target.hasPointerCapture?.(event.pointerId)) target.releasePointerCapture(event.pointerId);
  };

  override render() {
    return html`
      <div
        class="scrim"
        part="scrim"
        @pointerdown=${(event: PointerEvent) => {
          if (event.target === event.currentTarget) this.close();
        }}
      >
        <div
          class=${`panel ${this.dragging ? 'dragging' : ''}`}
          part="panel"
          role="dialog"
          aria-modal="true"
          aria-label=${this.title}
          tabindex="-1"
          style=${`--m-sheet-drag:${this.offset}px`}
          @keydown=${this.trapFocus}
        >
          <div
            class="grabber-area"
            @pointerdown=${this.dragStart}
            @pointermove=${this.dragMove}
            @pointerup=${this.dragEnd}
            @pointercancel=${this.dragEnd}
          >
            <span class="grabber" aria-hidden="true"></span>
          </div>
          <div class="head">
            <div class="title">${this.title}</div>
            <button class="close" type="button" aria-label="Close" @click=${this.close}>
              <span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M6 6l12 12M18 6 6 18"></path>
                </svg>
              </span>
            </button>
          </div>
          <div class="body"><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-sheet': MSheet;
  }
}
