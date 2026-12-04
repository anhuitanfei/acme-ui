import { html, css, nothing, type PropertyValues } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { emit, nextId } from '../internal/utils.js';

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  disabled?: boolean;
  badge?: string | number;
}

export type NavLayout = 'top' | 'side';
export interface NavNavigateDetail {
  id: string;
  item: NavItem;
}

/**
 * `<ui-nav>` — responsive navigation. At viewport >=768px it renders a top bar
 * or sidebar; below that it collapses into a hamburger + drawer with focus
 * trapping and Escape handling. (Page-level nav deliberately uses a media
 * query: a desktop sidebar is narrow, so container width cannot decide.)
 *
 * @slot brand - Brand/logo content for the bar (falls back to the `brand` prop)
 * @fires ui-navigate - `{ id, item }` when an item is activated
 */
@customElement('ui-nav')
export class UiNav extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }

      .bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-3, 12px);
        padding: var(--ui-space-2, 8px) var(--ui-space-3, 12px);
        background: var(--ui-color-surface, #fff);
        border-block-end: 1px solid var(--ui-color-border, #e2e8f0);
      }

      :host([sticky]) .bar {
        position: sticky;
        inset-block-start: 0;
        z-index: var(--ui-z-sticky, 1100);
      }

      .brand {
        display: inline-flex;
        align-items: center;
        gap: var(--ui-space-2, 8px);
        font-size: var(--ui-text-md, 1rem);
        font-weight: var(--ui-font-weight-bold, 700);
        color: var(--ui-color-text, #0f172a);
        min-inline-size: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .desktop {
        display: none;
      }

      .burger {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 2.5rem;
        block-size: 2.5rem;
        padding: 0;
        border: 1px solid var(--ui-color-border-subtle, #e2e8f0);
        border-radius: var(--ui-radius-md, 12px);
        background: var(--ui-color-surface, #fff);
        color: var(--ui-color-text, #0f172a);
        cursor: pointer;
        flex: none;
      }

      .burger:focus-visible,
      .item:focus-visible,
      .drawer-close:focus-visible {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: 2px;
      }

      .links {
        display: flex;
        align-items: center;
        gap: var(--ui-space-1, 4px);
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .item {
        display: inline-flex;
        align-items: center;
        gap: var(--ui-space-2, 8px);
        padding: var(--ui-space-2, 8px) var(--ui-space-3, 12px);
        border: 0;
        border-radius: var(--ui-radius-md, 12px);
        background: transparent;
        color: var(--ui-color-text-muted, #475569);
        font: inherit;
        font-size: var(--ui-text-sm, 0.875rem);
        font-weight: var(--ui-font-weight-medium, 500);
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
        transition:
          background-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease);
      }

      .item:hover {
        background: var(--ui-color-neutral-soft, #f1f5f9);
        color: var(--ui-color-text, #0f172a);
      }

      .item[aria-current='page'] {
        background: var(--ui-color-primary-soft, #eff6ff);
        color: var(--ui-color-primary, #2563eb);
      }

      .item[aria-disabled='true'] {
        color: var(--ui-color-text-subtle, #64748b);
        cursor: not-allowed;
        opacity: 0.6;
      }

      .nav-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: 1.25rem;
        block-size: 1.25rem;
        padding-inline: 0.375rem;
        border-radius: var(--ui-radius-full, 9999px);
        background: var(--ui-color-primary-soft, #eff6ff);
        color: var(--ui-color-primary, #2563eb);
        font-size: var(--ui-text-xs, 0.75rem);
        line-height: 1;
      }

      .drawer-layer {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal, 1400);
        visibility: hidden;
        pointer-events: none;
      }

      .drawer-layer[data-open='true'] {
        visibility: visible;
        pointer-events: auto;
      }

      .scrim {
        position: absolute;
        inset: 0;
        background: var(--ui-color-overlay, rgb(15 23 42 / 0.5));
        backdrop-filter: blur(2px);
        opacity: 0;
        transition: opacity var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      .drawer-layer[data-open='true'] .scrim {
        opacity: 1;
      }

      .drawer {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        display: flex;
        flex-direction: column;
        gap: var(--ui-space-4, 16px);
        inline-size: min(85vw, 20rem);
        padding: var(--ui-space-4, 16px);
        padding-block-start: calc(var(--ui-space-4, 16px) + env(safe-area-inset-top, 0px));
        background: var(--ui-color-surface, #fff);
        border-radius: 0 var(--ui-radius-xl, 24px) var(--ui-radius-xl, 24px) 0;
        box-shadow: var(--ui-shadow-4, 0 20px 25px rgb(15 23 42 / 0.15));
        transform: translateX(-100%);
        transition: transform var(--ui-duration-slow, 320ms) var(--ui-ease-spring, ease);
        overflow-y: auto;
      }

      .drawer-layer[data-open='true'] .drawer {
        transform: translateX(0);
      }

      .drawer-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-3, 12px);
      }

      .drawer-close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 2.25rem;
        block-size: 2.25rem;
        border: 0;
        border-radius: var(--ui-radius-full, 9999px);
        background: transparent;
        color: var(--ui-color-text-muted, #475569);
        cursor: pointer;
        flex: none;
      }

      .drawer .links {
        flex-direction: column;
        align-items: stretch;
        gap: var(--ui-space-1, 4px);
      }

      .drawer .item {
        justify-content: space-between;
        padding: var(--ui-space-3, 12px);
        font-size: var(--ui-text-md, 1rem);
      }

      @media (min-width: 768px) {
        .bar {
          border-block-end-color: transparent;
        }

        .burger,
        .drawer-layer {
          display: none !important;
        }

        .desktop {
          display: block;
        }

        :host([layout='top']) .bar {
          padding-inline: var(--ui-space-5, 20px);
          border-block-end-color: var(--ui-color-border, #e2e8f0);
        }

        :host([layout='top']) .desktop {
          margin-inline-start: auto;
        }

        :host([layout='side']) .bar {
          flex-direction: column;
          align-items: stretch;
          block-size: 100%;
          padding: var(--ui-space-4, 16px);
          border-block-end: 0;
          border-inline-end: 1px solid var(--ui-color-border, #e2e8f0);
          gap: var(--ui-space-6, 24px);
        }

        :host([layout='side']) .links {
          flex-direction: column;
          align-items: stretch;
        }

        :host([layout='side']) .item {
          justify-content: space-between;
          padding-block: var(--ui-space-3, 12px);
        }
      }
    `,
  ];

  private readonly uid = nextId('ui-nav');
  private drawerKeyHandler?: (event: Event) => void;
  private previousOverflow = '';

  @property({ type: Array }) items: NavItem[] = [];
  @property({ reflect: true }) value = '';
  @property() brand = '';
  @property({ reflect: true }) layout: NavLayout = 'top';
  @property({ type: Boolean, reflect: true }) sticky = false;
  @property() ariaLabel = '';
  @property({ type: Boolean, reflect: true, attribute: 'mobile-open' }) mobileOpen = false;

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('resize', this.handleViewportResize);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener('resize', this.handleViewportResize);
    this.unlockScroll();
  }

  override updated(changed: PropertyValues<this>): void {
    if (changed.has('mobileOpen')) {
      if (this.mobileOpen) {
        this.lockScroll();
        this.drawerKeyHandler = (event) => this.handleDrawerKeydown(event as KeyboardEvent);
        this.shadowRoot?.querySelector('.drawer-layer')?.addEventListener('keydown', this.drawerKeyHandler);
        queueMicrotask(() => {
          this.shadowRoot?.querySelector<HTMLElement>('.drawer-close')?.focus();
        });
      } else {
        this.unlockScroll();
        if (this.drawerKeyHandler) {
          this.shadowRoot
            ?.querySelector('.drawer-layer')
            ?.removeEventListener('keydown', this.drawerKeyHandler);
          this.drawerKeyHandler = undefined;
        }
      }
    }
  }

  override render() {
    return html`
      <div class="bar" part="bar">
        <span class="brand" part="brand">
          <slot name="brand">${this.brand}</slot>
        </span>
        <div class="desktop" part="desktop">
          <nav aria-label=${this.ariaLabel || this.t('nav.label')}>
            <ul class="links" part="links">
              ${this.items.map((item) => this.renderItem(item))}
            </ul>
          </nav>
        </div>
        <button
          class="burger"
          part="menu-button"
          type="button"
          aria-label=${this.t('nav.openMenu')}
          aria-expanded=${this.mobileOpen ? 'true' : 'false'}
          aria-controls=${`${this.uid}-drawer`}
          @click=${this.toggleDrawer}
        >
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path d="M3 5h14M3 10h14M3 15h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
      </div>
      <div
        class="drawer-layer"
        part="drawer-layer"
        data-open=${this.mobileOpen ? 'true' : 'false'}
        ?inert=${!this.mobileOpen}
      >
        <div class="scrim" part="scrim" @click=${this.closeDrawer}></div>
        <aside
          class="drawer"
          part="drawer"
          id=${`${this.uid}-drawer`}
          role="dialog"
          aria-modal="true"
          aria-label=${this.ariaLabel || this.t('nav.label')}
        >
          <div class="drawer-head">
            <span class="brand">${this.brand}</span>
            <button
              class="drawer-close"
              part="drawer-close"
              type="button"
              aria-label=${this.t('nav.closeMenu')}
              @click=${this.closeDrawer}
            >
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>
          <nav aria-label=${this.ariaLabel || this.t('nav.label')}>
            <ul class="links" part="drawer-links">
              ${this.items.map((item) => this.renderItem(item))}
            </ul>
          </nav>
        </aside>
      </div>
    `;
  }

  private renderItem(item: NavItem) {
    const current = item.id === this.value;
    const badge = item.badge != null
      ? html`<span class="nav-badge" part="item-badge">${item.badge}</span>`
      : nothing;
    const common = html`${item.label}${badge}`;
    if (item.href) {
      return html`<li>
        <a
          class="item"
          part="item"
          href=${item.disabled ? nothing : item.href}
          aria-current=${current ? 'page' : nothing}
          aria-disabled=${item.disabled ? 'true' : nothing}
          tabindex=${item.disabled ? '-1' : nothing}
          @click=${(event: MouseEvent) => this.handleItemClick(event, item)}
        >
          ${common}
        </a>
      </li>`;
    }
    return html`<li>
      <button
        class="item"
        part="item"
        type="button"
        aria-current=${current ? 'page' : nothing}
        ?disabled=${item.disabled}
        @click=${(event: MouseEvent) => this.handleItemClick(event, item)}
      >
        ${common}
      </button>
    </li>`;
  }

  private handleItemClick(event: MouseEvent, item: NavItem) {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    this.value = item.id;
    this.closeDrawer();
    emit<NavNavigateDetail>(this, 'ui-navigate', { id: item.id, item });
  }

  private toggleDrawer = () => {
    this.mobileOpen = !this.mobileOpen;
  };

  private closeDrawer = () => {
    const wasOpen = this.mobileOpen;
    this.mobileOpen = false;
    if (wasOpen && !window.matchMedia('(min-width: 768px)').matches) {
      queueMicrotask(() => this.shadowRoot?.querySelector<HTMLElement>('.burger')?.focus());
    }
  };

  private handleViewportResize = () => {
    if (window.matchMedia('(min-width: 768px)').matches && this.mobileOpen) {
      this.closeDrawer();
    }
  };

  private lockScroll() {
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  private unlockScroll() {
    if (this.previousOverflow !== undefined && document.body) {
      document.body.style.overflow = this.previousOverflow;
    }
  }

  private handleDrawerKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      this.closeDrawer();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = Array.from(
      this.shadowRoot?.querySelectorAll<HTMLElement>(
        '.drawer a[href], .drawer button:not([disabled])',
      ) ?? [],
    ).filter((element) => element.offsetParent !== null);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = this.shadowRoot?.activeElement as HTMLElement | null;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-nav': UiNav;
  }
}
