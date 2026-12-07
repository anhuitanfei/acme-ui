import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

export interface IndexItem {
  label: string;
  description?: string;
}

export interface IndexGroup {
  letter: string;
  items: IndexItem[];
}

@customElement('m-index-bar')
export class MIndexBar extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .wrap {
        position: relative;
        display: flex;
        height: var(--m-index-height, 380px);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-grouped-surface);
        overflow: hidden;
      }
      .scroller {
        position: relative;
        flex: 1;
        min-width: 0;
        overflow-y: auto;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
      }
      .scroller::-webkit-scrollbar {
        display: none;
      }
      .group-head {
        position: sticky;
        top: 0;
        z-index: 1;
        height: 26px;
        padding: 0 12px;
        display: flex;
        align-items: center;
        background: var(--ui-color-grouped-bg);
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-caption-1);
        font-weight: 600;
        backdrop-filter: blur(12px);
      }
      .row {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1px;
        min-height: 48px;
        padding: 7px 12px;
        border-bottom: 0.5px solid var(--ui-color-separator);
        background: var(--ui-color-grouped-surface);
      }
      .row:last-child {
        border-bottom: 0;
      }
      .row strong {
        font-size: var(--ui-text-body);
        line-height: 1.25;
        font-weight: 400;
        color: var(--ui-color-label);
      }
      .row small {
        font-size: var(--ui-text-caption-1);
        color: var(--ui-color-label-3);
        line-height: 1.25;
      }
      .rail {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        width: 26px;
        padding: 8px 0;
        touch-action: none;
        user-select: none;
      }
      .rail button {
        position: relative;
        display: grid;
        place-items: center;
        width: 22px;
        min-height: 18px;
        padding: 0;
        border-radius: 50%;
        color: var(--ui-color-label-3);
        font-size: 10px;
        font-weight: 600;
        line-height: 1;
        transition: color var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .rail button::after {
        content: '';
        position: absolute;
        inset: -3px -2px;
      }
      .rail button[aria-current='true'] {
        color: var(--ui-color-primary-on);
        background: var(--ui-color-primary);
      }
      .bubble {
        position: absolute;
        right: 34px;
        top: 50%;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        margin-top: -22px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--ui-color-label) 78%, transparent);
        color: var(--ui-color-text-inverse);
        font-size: var(--ui-text-headline);
        font-weight: 600;
        opacity: 0;
        transform: scale(0.9);
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-fast) var(--ui-ease-standard);
        pointer-events: none;
      }
      .bubble.show {
        opacity: 1;
        transform: scale(1);
      }
    `,
  ];

  @property({ attribute: false }) groups: IndexGroup[] = [];
  @state() private active = '';
  @state() private bubble = '';

  private jumpTo(letter: string, smooth = true): void {
    if (!letter) return;
    const section = this.renderRoot.querySelector<HTMLElement>(`[data-letter="${CSS.escape(letter)}"]`);
    const scroller = this.renderRoot.querySelector<HTMLElement>('.scroller');
    if (!section || !scroller) return;
    scroller.scrollTo({ top: section.offsetTop, behavior: smooth ? 'smooth' : 'auto' });
    this.active = letter;
    this.emit('d-select', { letter });
  }

  private onScroll = (): void => {
    const scroller = this.renderRoot.querySelector<HTMLElement>('.scroller');
    if (!scroller) return;
    const sections = [...this.renderRoot.querySelectorAll<HTMLElement>('[data-letter]')];
    let current = sections[0]?.dataset.letter ?? '';
    for (const section of sections) {
      if (section.offsetTop - scroller.scrollTop <= 30) current = section.dataset.letter ?? current;
      else break;
    }
    if (current) this.active = current;
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.active = this.groups[0]?.letter ?? '';
  }

  private pick(letter: string): void {
    this.bubble = letter;
    this.jumpTo(letter, false);
  }

  private railMove = (event: PointerEvent): void => {
    const rail = this.renderRoot.querySelector<HTMLElement>('.rail');
    if (!rail) return;
    const rect = rail.getBoundingClientRect();
    const ratio = Math.min(0.999, Math.max(0, (event.clientY - rect.top) / rect.height));
    const group = this.groups[Math.floor(ratio * this.groups.length)];
    if (group && group.letter !== this.bubble) this.pick(group.letter);
  };

  private railDown = (event: PointerEvent): void => {
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    this.railMove(event);
  };

  private railUp = (): void => {
    this.bubble = '';
  };

  override render() {
    return html`
      <div class="wrap">
        <div class="scroller" tabindex="0" role="region" aria-label="Index list" @scroll=${this.onScroll}>
          ${this.groups.map(
            (group) => html`
              <section data-letter=${group.letter} aria-label=${group.letter}>
                <div class="group-head">${group.letter}</div>
                ${group.items.map(
                  (item) => html`
                    <div class="row">
                      <strong>${item.label}</strong>
                      ${item.description ? html`<small>${item.description}</small>` : nothing}
                    </div>
                  `,
                )}
              </section>
            `,
          )}
        </div>
        <div
          class="rail"
          role="navigation"
          aria-label="Alphabet index"
          @pointerdown=${this.railDown}
          @pointermove=${(event: PointerEvent) => {
            if (event.buttons === 1) this.railMove(event);
          }}
          @pointerup=${this.railUp}
          @pointercancel=${this.railUp}
        >
          ${this.groups.map(
            (group) => html`
              <button
                type="button"
                aria-current=${this.active === group.letter ? 'true' : 'false'}
                aria-label=${`Jump to ${group.letter}`}
                @click=${() => this.jumpTo(group.letter)}
              >
                ${group.letter}
              </button>
            `,
          )}
        </div>
        <span class=${`bubble ${this.bubble ? 'show' : ''}`} aria-hidden="true">${this.bubble}</span>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-index-bar': MIndexBar;
  }
}
