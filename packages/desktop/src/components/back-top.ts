import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-back-top')
export class DBackTop extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: fixed;
        right: var(--right, 24px);
        bottom: var(--bottom, 24px);
        z-index: var(--ui-z-popover);
        display: block;
      }
      :host([contained]) {
        position: absolute;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: var(--ui-radius-full);
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-muted);
        box-shadow: var(--ui-shadow-2);
        opacity: 0;
        transform: translateY(6px) scale(0.94);
        pointer-events: none;
        transition:
          opacity var(--ui-duration-base) var(--ui-ease-standard),
          transform var(--ui-duration-base) var(--ui-ease-spring),
          color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      :host([visible]) button {
        opacity: 1;
        transform: none;
        pointer-events: auto;
      }
      button:hover {
        color: var(--ui-color-primary);
        border-color: color-mix(in srgb, var(--ui-color-primary) 34%, var(--ui-color-border));
      }
      button:active {
        transform: scale(0.94);
      }
      @media (prefers-reduced-motion: reduce) {
        button {
          transition: opacity var(--ui-duration-fast) linear;
        }
      }
    `,
  ];

  @property() target = '';
  @property({ type: Number }) threshold = 240;
  @property({ type: Number }) right = 24;
  @property({ type: Number }) bottom = 24;
  @property({ type: Boolean, reflect: true }) contained = false;
  @property() label = 'Back to top';

  @state() private visible = false;

  private scroller: HTMLElement | Window = window;

  override connectedCallback(): void {
    super.connectedCallback();
    requestAnimationFrame(() => this.bind());
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.scroller.removeEventListener('scroll', this.onScroll as EventListener);
    window.removeEventListener('scroll', this.onScroll);
  }

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('target')) this.bind();
    if (changed.has('right') || changed.has('bottom')) {
      this.style.setProperty('--right', `${this.right}px`);
      this.style.setProperty('--bottom', `${this.bottom}px`);
    }
  }

  private bind() {
    this.scroller.removeEventListener('scroll', this.onScroll as EventListener);
    window.removeEventListener('scroll', this.onScroll);
    const element = this.target ? document.querySelector<HTMLElement>(this.target) : null;
    this.scroller = element ?? window;
    this.scroller.addEventListener('scroll', this.onScroll as EventListener, { passive: true });
    this.measure();
  }

  private onScroll = () => this.measure();

  private measure() {
    const scrollTop = this.scroller instanceof Window ? window.scrollY : this.scroller.scrollTop;
    const visible = scrollTop > this.threshold;
    if (visible !== this.visible) {
      this.visible = visible;
      this.toggleAttribute('visible', visible);
    }
  }

  private toTop() {
    this.scroller.scrollTo({ top: 0, behavior: 'smooth' });
    this.emit('d-click', {});
  }

  override render() {
    return html`
      <button
        type="button"
        part="button"
        aria-label=${this.label}
        title=${this.label}
        tabindex=${this.visible ? 0 : -1}
        @click=${this.toTop}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6"></path>
        </svg>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-back-top': DBackTop;
  }
}
