import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-nav-bar')
export class MNavBar extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        position: sticky;
        top: 0;
        z-index: var(--ui-z-sticky);
        background: color-mix(in srgb, var(--ui-color-grouped-bg) 82%, transparent);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
        transition: border-color var(--ui-duration-fast) var(--ui-ease-standard);
        border-bottom: 1px solid transparent;
      }
      :host([data-scrolled]) {
        border-bottom-color: var(--ui-color-separator);
      }
      @media (prefers-reduced-transparency: reduce) {
        :host {
          background: var(--ui-color-grouped-bg);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
      }
      .bar {
        position: relative;
        display: flex;
        align-items: center;
        height: var(--ui-layout-mobile-nav);
        padding: 0 8px;
      }
      .back {
        display: inline-flex;
        align-items: center;
        gap: 1px;
        min-width: 44px;
        height: 44px;
        padding: 0 8px;
        color: var(--ui-color-primary);
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        z-index: 1;
      }
      .back svg {
        margin-left: -6px;
      }
      .back-label {
        max-width: 90px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .center {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-headline);
        color: var(--ui-color-label);
        white-space: nowrap;
        opacity: 0;
        transition: opacity var(--ui-duration-base) var(--ui-ease-standard);
        pointer-events: none;
      }
      :host(:not([large-title])) .center,
      :host([data-collapsed]) .center {
        opacity: 1;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-left: auto;
        z-index: 1;
      }
      .large {
        max-height: 52px;
        padding: 0 16px;
        overflow: hidden;
        transition:
          max-height var(--ui-duration-base) var(--ui-ease-standard),
          opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      :host([data-large-slot]) .large {
        max-height: 240px;
      }
      .large h1 {
        margin: 0;
        padding: 0 0 11px;
        font-size: var(--ui-text-large-title);
        line-height: var(--ui-leading-large-title);
        font-weight: 400;
        letter-spacing: var(--ui-tracking-large-title);
        color: var(--ui-color-label);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      :host([data-collapsed]) .large {
        max-height: 0;
        opacity: 0;
      }
      :host(:not([large-title])) .large {
        display: none;
      }
      .large-slot {
        padding-bottom: 10px;
      }
      .large-slot[hidden] {
        display: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .large,
        .center {
          transition: none;
        }
      }
    `,
  ];

  @property() title = '';
  @property({ attribute: 'back-label' }) backLabel = '';
  @property({ type: Boolean, reflect: true, attribute: 'large-title' }) largeTitle = false;
  @state() private collapsed = false;
  @state() private hasLargeSlot = false;

  private onLargeSlotChange = (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    this.hasLargeSlot = slot.assignedNodes().length > 0;
    this.toggleAttribute('data-large-slot', this.hasLargeSlot);
  };

  #scroller: HTMLElement | Window | null = null;
  #onScroll = () => {
    const top =
      this.#scroller instanceof Window
        ? window.scrollY
        : (this.#scroller as HTMLElement | null)?.scrollTop ?? 0;
    const next = top > 52;
    if (next !== this.collapsed) this.collapsed = next;
    this.toggleAttribute('data-collapsed', next);
    this.toggleAttribute('data-scrolled', top > 0);
  };

  override connectedCallback(): void {
    super.connectedCallback();
    requestAnimationFrame(() => {
      let node: HTMLElement | null = this.parentElement;
      while (node && node !== document.body) {
        const overflow = getComputedStyle(node).overflowY;
        if (overflow === 'auto' || overflow === 'scroll') break;
        node = node.parentElement;
      }
      this.#scroller = node ?? window;
      this.#scroller.addEventListener('scroll', this.#onScroll, { passive: true });
      this.#onScroll();
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#scroller?.removeEventListener('scroll', this.#onScroll);
  }

  private back = () => this.emit('m-back', {});

  override render() {
    return html`
      <div class="bar" part="bar">
        ${this.backLabel
          ? html`<button class="back" type="button" @click=${this.back} aria-label=${this.backLabel}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m14.5 6-6 6 6 6"></path>
              </svg>
              <span class="back-label">${this.backLabel}</span>
            </button>`
          : html`<slot name="leading"></slot>`}
        <div class="center">${this.title}</div>
        <div class="actions"><slot name="actions"></slot></div>
      </div>
      ${this.largeTitle
        ? html`<div class="large">
            <h1>${this.title}</h1>
            <div class="large-slot" ?hidden=${!this.hasLargeSlot}>
              <slot @slotchange=${this.onLargeSlotChange}></slot>
            </div>
          </div>`
        : html`<slot></slot>`}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-nav-bar': MNavBar;
  }
}
