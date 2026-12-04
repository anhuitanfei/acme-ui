import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface AnchorItem {
  id: string;
  label: string;
  level?: number;
}

@customElement('d-anchor')
export class DAnchor extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .rail {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding-left: 11px;
      }
      .rail::before {
        content: '';
        position: absolute;
        top: 4px;
        bottom: 4px;
        left: 0;
        width: 1px;
        background: var(--ui-color-border);
      }
      a {
        position: relative;
        display: block;
        padding: 4px 8px;
        border-radius: 6px;
        font-size: 12px;
        line-height: 18px;
        color: var(--ui-color-text-muted);
        text-decoration: none;
        padding-left: calc(8px + var(--depth, 0) * 10px);
        transition:
          color var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      a:hover {
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      a[aria-current='true'] {
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      a[aria-current='true']::before {
        content: '';
        position: absolute;
        left: -11px;
        top: 4px;
        bottom: 4px;
        width: 2px;
        border-radius: 2px;
        background: var(--ui-color-primary);
      }
      a:focus-visible {
        outline-offset: 0;
      }
    `,
  ];

  @property({ attribute: false }) items: AnchorItem[] = [];
  @property() root = '';
  @property({ type: Number }) offset = 16;

  @state() private active = '';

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
    if (changed.has('root')) this.bind();
  }

  private bind() {
    this.scroller.removeEventListener('scroll', this.onScroll as EventListener);
    window.removeEventListener('scroll', this.onScroll);
    const root = this.root ? document.querySelector<HTMLElement>(this.root) : null;
    this.scroller = root ?? window;
    this.scroller.addEventListener('scroll', this.onScroll as EventListener, { passive: true });
    this.measure();
  }

  private target(id: string): HTMLElement | null {
    const root = this.root ? document.querySelector<HTMLElement>(this.root) : null;
    return (root ? root.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : document.getElementById(id)) ?? null;
  }

  private onScroll = () => this.measure();

  private measure() {
    const root = this.root ? document.querySelector<HTMLElement>(this.root) : null;
    const top = root ? root.getBoundingClientRect().top : 0;
    let current = this.items[0]?.id ?? '';
    for (const item of this.items) {
      const element = this.target(item.id);
      if (!element) continue;
      if (element.getBoundingClientRect().top - top <= this.offset + 24) current = item.id;
    }
    if (current !== this.active) {
      this.active = current;
      this.emit('d-change', { id: current });
    }
  }

  private go(item: AnchorItem) {
    const element = this.target(item.id);
    if (!element) return;
    const root = this.root ? document.querySelector<HTMLElement>(this.root) : null;
    if (root) {
      root.scrollTo({ top: element.offsetTop - this.offset, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - this.offset, behavior: 'smooth' });
    }
    this.active = item.id;
    this.emit('d-change', { id: item.id });
  }

  override render() {
    return html`
      <nav class="rail" part="anchor" aria-label="On this page">
        ${this.items.map(
          (item) => html`<a
            href=${`#${item.id}`}
            data-id=${item.id}
            style=${`--depth:${(item.level ?? 1) - 1}`}
            aria-current=${this.active === item.id ? 'true' : nothing}
            @click=${(event: MouseEvent) => {
              event.preventDefault();
              this.go(item);
            }}
          >${item.label}</a>`,
        )}
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-anchor': DAnchor;
  }
}
