import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';
import { activeElementDeep, lockScroll, restoreFocus, trapTab, unlockScroll } from '../internal/overlay.js';

export interface TourStep {
  target: string;
  title: string;
  description?: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
}

interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

@customElement('d-tour')
export class DTour extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: contents;
      }
      .spot {
        position: fixed;
        z-index: calc(var(--ui-z-modal) + 1);
        border-radius: 10px;
        box-shadow: 0 0 0 9999px color-mix(in srgb, var(--ui-color-bg) 66%, transparent);
        border: 1.5px solid var(--ui-color-primary);
        pointer-events: none;
        transition:
          top var(--ui-duration-slow) var(--ui-ease-standard),
          left var(--ui-duration-slow) var(--ui-ease-standard),
          width var(--ui-duration-slow) var(--ui-ease-standard),
          height var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .panel {
        position: fixed;
        z-index: calc(var(--ui-z-modal) + 2);
        width: 300px;
        padding: 14px;
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: tour-in var(--ui-duration-base) var(--ui-ease-emphasized);
      }
      @keyframes tour-in {
        from {
          opacity: 0;
          transform: translateY(4px) scale(0.98);
        }
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      .count {
        font-size: 10px;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
        font-weight: 600;
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: var(--ui-radius-full);
        color: var(--ui-color-text-subtle);
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .title {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: -0.01em;
        color: var(--ui-color-text);
      }
      .desc {
        margin: 4px 0 0;
        font-size: 12px;
        line-height: 1.55;
        color: var(--ui-color-text-muted);
      }
      .foot {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 14px;
      }
      .skip {
        margin-right: auto;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        padding: 4px 2px;
      }
      .skip:hover {
        color: var(--ui-color-text);
      }
      .btn {
        height: 28px;
        padding: 0 10px;
        border-radius: var(--ui-radius-control);
        border: 1px solid var(--ui-color-border);
        font-size: 11px;
        color: var(--ui-color-text);
      }
      .btn:hover {
        border-color: var(--ui-color-border-strong);
      }
      .btn:disabled {
        opacity: 0.4;
      }
      .btn.primary {
        border-color: transparent;
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      .btn.primary:hover {
        background: color-mix(in srgb, var(--ui-color-primary) 88%, var(--ui-color-text));
      }
      .dots {
        display: flex;
        gap: 4px;
        margin-top: 10px;
      }
      .dots span {
        width: 4px;
        height: 4px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-border-strong);
      }
      .dots span.on {
        width: 12px;
        background: var(--ui-color-primary);
      }
      @media (prefers-reduced-motion: reduce) {
        .spot,
        .panel {
          transition: none;
          animation: none;
        }
      }
    `,
  ];

  @property({ attribute: false }) steps: TourStep[] = [];
  @property({ attribute: 'skip-label' }) skipLabel = 'Skip';
  @property({ attribute: 'back-label' }) backLabel = 'Back';
  @property({ attribute: 'next-label' }) nextLabel = 'Next';
  @property({ attribute: 'done-label' }) doneLabel = 'Done';
  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: Number }) current = 0;

  @state() private index = 0;
  @state() private box: Box | null = null;
  @state() private panelTop = 0;
  @state() private panelLeft = 0;
  private returnFocus: HTMLElement | null = null;
  private scrollLocked = false;

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('current')) this.index = Math.max(0, Math.min(this.steps.length - 1, this.current));
    if (changed.has('open') || changed.has('current')) requestAnimationFrame(() => this.measure());
  }

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('resize', this.measure);
    window.addEventListener('scroll', this.measure, true);
    document.addEventListener('keydown', this.onKey);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener('resize', this.measure);
    window.removeEventListener('scroll', this.measure, true);
    document.removeEventListener('keydown', this.onKey);
    if (this.scrollLocked) {
      unlockScroll();
      this.scrollLocked = false;
    }
  }

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (!changed.has('open')) return;
    if (this.open) {
      this.returnFocus = activeElementDeep();
      lockScroll();
      this.scrollLocked = true;
      requestAnimationFrame(() => this.renderRoot.querySelector<HTMLElement>('.panel')?.focus());
    } else {
      if (this.scrollLocked) {
        unlockScroll();
        this.scrollLocked = false;
      }
      restoreFocus(this.returnFocus);
      this.returnFocus = null;
    }
  }

  private measure = () => {
    if (!this.open) return;
    const step = this.steps[this.index];
    if (!step) return;
    const target = document.querySelector<HTMLElement>(step.target);
    if (!target) {
      this.box = null;
      this.panelLeft = Math.max(12, (window.innerWidth - 300) / 2);
      this.panelTop = Math.max(12, (window.innerHeight - 170) / 2);
      return;
    }
    const rect = target.getBoundingClientRect();
    this.box = { top: rect.top - 4, left: rect.left - 4, width: rect.width + 8, height: rect.height + 8 };
    const placement = step.placement ?? 'bottom';
    const width = 300;
    const height = 168;
    let left = rect.left + rect.width / 2 - width / 2;
    let top = rect.bottom + 12;
    if (placement === 'top') top = rect.top - height - 12;
    if (placement === 'left') {
      left = rect.left - width - 12;
      top = rect.top + rect.height / 2 - height / 2;
    }
    if (placement === 'right') {
      left = rect.right + 12;
      top = rect.top + rect.height / 2 - height / 2;
    }
    if (top + height > window.innerHeight - 12) top = Math.max(12, rect.top - height - 12);
    this.panelLeft = Math.max(12, Math.min(window.innerWidth - width - 12, left));
    this.panelTop = Math.max(12, Math.min(window.innerHeight - height - 12, top));
  };

  private onKey = (event: KeyboardEvent) => {
    if (!this.open) return;
    if (event.key === 'Escape') {
      this.close();
      return;
    }
    trapTab(event, this);
    if (event.key === 'ArrowRight') this.next();
    else if (event.key === 'ArrowLeft') this.prev();
  };

  private go(index: number) {
    const target = Math.max(0, Math.min(this.steps.length - 1, index));
    this.index = target;
    this.current = target;
    this.emit('d-change', { current: target, step: this.steps[target] });
    requestAnimationFrame(() => this.measure());
  }

  private next() {
    if (this.index >= this.steps.length - 1) this.close();
    else this.go(this.index + 1);
  }

  private prev() {
    this.go(this.index - 1);
  }

  private close() {
    this.open = false;
    this.emit('d-close', {});
  }

  override render() {
    if (!this.open) return nothing;
    const step = this.steps[this.index];
    if (!step) return nothing;
    return html`
      ${this.box
        ? html`<div class="spot" style=${`top:${this.box.top}px;left:${this.box.left}px;width:${this.box.width}px;height:${this.box.height}px`}></div>`
        : nothing}
      <div class="panel" role="dialog" aria-modal="true" aria-label=${step.title} tabindex="-1" style=${`top:${this.panelTop}px;left:${this.panelLeft}px`}>
        <div class="head">
          <span class="count">Step ${this.index + 1} of ${this.steps.length}</span>
          <button class="close" type="button" aria-label="Close tour" @click=${this.close}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
          </button>
        </div>
        <h3 class="title">${step.title}</h3>
        ${step.description ? html`<p class="desc">${step.description}</p>` : nothing}
        <div class="dots">${this.steps.map((_, i) => html`<span class=${i === this.index ? 'on' : ''}></span>`)}</div>
        <div class="foot">
          <button class="skip" type="button" @click=${this.close}>${this.skipLabel}</button>
          <button class="btn" type="button" ?disabled=${this.index === 0} @click=${this.prev}>${this.backLabel}</button>
          <button class="btn primary" type="button" @click=${this.next}>${this.index === this.steps.length - 1 ? this.doneLabel : this.nextLabel}</button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-tour': DTour;
  }
}
