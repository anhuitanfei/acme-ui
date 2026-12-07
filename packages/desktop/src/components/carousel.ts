import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface CarouselItem {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
}

const TONES = [
  'var(--ui-color-gradient-brand)',
  'var(--ui-color-gradient-warm)',
  'var(--ui-color-gradient-cool)',
  'var(--ui-color-gradient-mint)',
];

@customElement('d-carousel')
export class DCarousel extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .frame {
        position: relative;
        border-radius: var(--ui-radius-card);
        overflow: hidden;
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface);
      }
      .viewport {
        overflow: hidden;
      }
      .track {
        display: flex;
        transition: transform var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .slide {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        gap: 6px;
        width: 100%;
        min-width: 100%;
        height: 216px;
        padding: 22px 24px;
        color: var(--ui-color-text-inverse);
      }
      .slide::before {
        content: '';
        position: absolute;
        inset: 0;
        background: var(--tone);
        opacity: 0.92;
      }
      .slide::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgb(0 0 0 / 0) 32%, rgb(0 0 0 / 0.34) 100%);
      }
      .copy {
        position: relative;
        z-index: 1;
        max-width: 60%;
      }
      .eyebrow {
        display: inline-block;
        margin-bottom: 6px;
        padding: 2px 8px;
        border-radius: var(--ui-radius-full);
        background: rgb(255 255 255 / 0.18);
        font-size: 10px;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        font-weight: 600;
        backdrop-filter: blur(4px);
      }
      .title {
        margin: 0;
        font-size: 21px;
        line-height: 1.2;
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      .desc {
        margin: 4px 0 0;
        font-size: 12px;
        line-height: 1.5;
        color: rgb(255 255 255 / 0.86);
      }
      .nav {
        position: absolute;
        z-index: 2;
        top: 50%;
        transform: translateY(-50%);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: var(--ui-radius-full);
        color: #fff;
        background: rgb(0 0 0 / 0.26);
        backdrop-filter: blur(6px);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .nav:hover {
        background: rgb(0 0 0 / 0.42);
      }
      .nav.prev {
        left: 12px;
      }
      .nav.next {
        right: 12px;
      }
      .dots {
        position: absolute;
        z-index: 2;
        left: 24px;
        bottom: 14px;
        display: flex;
        gap: 6px;
      }
      .dot {
        width: 6px;
        height: 6px;
        padding: 0;
        border-radius: var(--ui-radius-full);
        background: rgb(255 255 255 / 0.42);
        transition:
          width var(--ui-duration-base) var(--ui-ease-standard),
          background-color var(--ui-duration-base) var(--ui-ease-standard);
      }
      .dot[aria-current='true'] {
        width: 18px;
        background: #fff;
      }
      @media (prefers-reduced-motion: reduce) {
        .track {
          transition: none;
        }
      }
    `,
  ];

  @property({ attribute: false }) items: CarouselItem[] = [];
  @property({ type: Number }) index = 0;
  @property({ type: Number, attribute: 'autoplay-interval' }) autoplayInterval = 0;
  @property({ type: Boolean, reflect: true }) loop = true;

  @state() private current = 0;
  @state() private paused = false;

  private timer?: number;

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('index')) this.current = this.wrap(this.index);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('pointerenter', this.pause);
    this.addEventListener('pointerleave', this.resume);
    this.addEventListener('focusin', this.pause);
    this.addEventListener('focusout', this.resume);
    this.restart();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('pointerenter', this.pause);
    this.removeEventListener('pointerleave', this.resume);
    this.removeEventListener('focusin', this.pause);
    this.removeEventListener('focusout', this.resume);
    if (this.timer) window.clearInterval(this.timer);
  }

  override updated(): void {
    this.restart();
  }

  private pause = () => {
    this.paused = true;
  };

  private resume = () => {
    this.paused = false;
  };

  private restart() {
    if (this.timer) window.clearInterval(this.timer);
    if (!this.autoplayInterval || this.items.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.timer = window.setInterval(() => {
      if (!this.paused) this.go(this.current + 1);
    }, Math.max(1800, this.autoplayInterval));
  }

  private wrap(value: number) {
    const count = this.items.length;
    if (!count) return 0;
    if (this.loop) return ((value % count) + count) % count;
    return Math.max(0, Math.min(count - 1, value));
  }

  private go(next: number) {
    if (!this.items.length) return;
    const target = this.wrap(next);
    if (target === this.current) return;
    this.current = target;
    this.index = target;
    this.emit('d-change', { index: target, item: this.items[target] });
  }

  private onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.go(this.current + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.go(this.current - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.go(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.go(this.items.length - 1);
    }
  };

  override render() {
    return html`
      <div class="frame" part="carousel" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Featured" @keydown=${this.onKey}>
        <div class="viewport">
          <div class="track" style=${`transform:translateX(-${this.current * 100}%)`}>
            ${this.items.map(
              (item, i) => html`<div
                class="slide"
                role="group"
                aria-roledescription="slide"
                aria-label=${`${i + 1} of ${this.items.length}`}
                style=${`--tone:${TONES[i % TONES.length]}`}
              >
                <div class="copy">
                  ${item.eyebrow ? html`<span class="eyebrow">${item.eyebrow}</span>` : nothing}
                  <h2 class="title">${item.title}</h2>
                  ${item.description ? html`<p class="desc">${item.description}</p>` : nothing}
                </div>
              </div>`,
            )}
          </div>
        </div>
        <button class="nav prev" type="button" aria-label="Previous slide" @click=${() => this.go(this.current - 1)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"></path></svg>
        </button>
        <button class="nav next" type="button" aria-label="Next slide" @click=${() => this.go(this.current + 1)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>
        </button>
        <div class="dots" role="tablist" aria-label="Slides">
          ${this.items.map(
            (item, i) => html`<button
              class="dot"
              type="button"
              role="tab"
              aria-current=${i === this.current ? 'true' : 'false'}
              aria-label=${item.title}
              @click=${() => this.go(i)}
            ></button>`,
          )}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-carousel': DCarousel;
  }
}
