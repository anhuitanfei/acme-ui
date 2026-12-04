import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-affix')
export class DAffix extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .sentinel {
        height: 1px;
        margin-bottom: -1px;
      }
      .affix {
        position: sticky;
        z-index: 5;
        top: var(--top, 0px);
        transition: box-shadow var(--ui-duration-base) var(--ui-ease-standard);
      }
      :host([stuck]) .affix {
        box-shadow: var(--ui-shadow-2);
        border-radius: var(--ui-radius-lg);
      }
      .affix[data-bottom] {
        top: auto;
        bottom: var(--bottom-offset, 0px);
      }
    `,
  ];

  @property({ type: Number, attribute: 'offset-top' }) offsetTop = 0;
  @property({ type: Number, attribute: 'offset-bottom' }) offsetBottom = -1;
  @property() root = '';

  @state() private stuck = false;

  private observer?: IntersectionObserver;

  override connectedCallback(): void {
    super.connectedCallback();
    requestAnimationFrame(() => this.observe());
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer?.disconnect();
  }

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('root')) this.observe();
  }

  private observe() {
    this.observer?.disconnect();
    const sentinel = this.renderRoot.querySelector<HTMLElement>('.sentinel');
    if (!sentinel || typeof IntersectionObserver === 'undefined') return;
    const root = this.root ? document.querySelector<HTMLElement>(this.root) : null;
    this.observer = new IntersectionObserver(
      (entries) => {
        const next = !entries[0]?.isIntersecting;
        if (next !== this.stuck) {
          this.stuck = next;
          this.toggleAttribute('stuck', next);
          this.emit('d-change', { stuck: next });
        }
      },
      { root, threshold: 0 },
    );
    this.observer.observe(sentinel);
  }

  override render() {
    const bottom = this.offsetBottom >= 0;
    return html`
      <div class="sentinel"></div>
      <div
        class="affix"
        part="affix"
        ?data-bottom=${bottom}
        style=${bottom ? `--bottom-offset:${this.offsetBottom}px` : `--top:${this.offsetTop}px`}
      >
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-affix': DAffix;
  }
}
