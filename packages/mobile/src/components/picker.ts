import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, activeElementDeep, lockScroll, restoreFocus, sharedStyles, touchTarget, unlockScroll } from '../internal/base.js';

export interface PickerOption {
  label: string;
  value: string;
}

export interface PickerColumn {
  label?: string;
  options: PickerOption[];
}

@customElement('m-picker')
export class MPicker extends MobileElement {
  static override styles = [
    sharedStyles,
    touchTarget,
    css`
      :host {
        display: contents;
      }
      .overlay {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      .sheet {
        width: 100%;
        max-width: 480px;
        max-height: 76vh;
        display: flex;
        flex-direction: column;
        border-radius: var(--ui-radius-overlay) var(--ui-radius-overlay) 0 0;
        background: var(--ui-color-grouped-surface);
        box-shadow: var(--ui-shadow-overlay);
        padding-bottom: env(safe-area-inset-bottom, 0);
        animation: rise var(--ui-duration-slow) var(--ui-ease-emphasized);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      @keyframes rise {
        from {
          transform: translateY(24px);
          opacity: 0.4;
        }
      }
      .head {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        min-height: 52px;
        padding: 0 8px;
        border-bottom: 0.5px solid var(--ui-color-separator);
      }
      .head button {
        min-height: 44px;
        padding: 0 8px;
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-primary);
      }
      .head button:active {
        opacity: 0.55;
      }
      .head .cancel {
        justify-self: start;
      }
      .head .confirm {
        justify-self: end;
        font-weight: 600;
      }
      .head .confirm:disabled {
        color: var(--ui-color-label-3);
      }
      .head h2 {
        margin: 0;
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        font-weight: 600;
        color: var(--ui-color-label);
      }
      .body {
        display: flex;
        gap: 1px;
        overflow: hidden;
        padding: 8px 12px calc(8px + env(safe-area-inset-bottom, 0px));
        background: var(--ui-color-grouped-surface);
      }
      .column {
        position: relative;
        flex: 1;
        min-width: 0;
      }
      .column-label {
        display: block;
        padding: 6px 0;
        text-align: center;
        font-size: var(--ui-text-caption-1);
        color: var(--ui-color-label-3);
      }
      .wheel {
        max-height: 220px;
        overflow-y: auto;
        scrollbar-width: none;
        scroll-snap-type: y mandatory;
        -webkit-overflow-scrolling: touch;
      }
      .wheel::-webkit-scrollbar {
        display: none;
      }
      .option {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        min-height: 44px;
        padding: 0 8px;
        border-radius: 10px;
        font-size: var(--ui-text-body);
        color: var(--ui-color-label);
        scroll-snap-align: center;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .option:active {
        background: var(--ui-color-fill-2);
      }
      .option[aria-selected='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 10%, transparent);
        color: var(--ui-color-primary);
        font-weight: 600;
      }
      .empty {
        padding: var(--ui-space-6);
        text-align: center;
        color: var(--ui-color-label-3);
        font-size: var(--ui-text-footnote);
      }
      @media (prefers-reduced-motion: reduce) {
        .overlay,
        .sheet {
          animation: none;
        }
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String }) title = 'Select';
  @property({ type: String, attribute: 'confirm-text' }) confirmText = 'Done';
  @property({ type: String, attribute: 'cancel-text' }) cancelText = 'Cancel';
  @property({ attribute: false }) columns: PickerColumn[] = [];
  @property({ attribute: false }) value: string[] = [];
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, attribute: 'close-on-confirm' }) closeOnConfirm = true;

  @state() private pending: string[] = [];
  #returnFocus: HTMLElement | null = null;
  #scrollLocked = false;

  override willUpdate(changed: Map<string, unknown>): void {
    if (changed.has('value') || changed.has('open')) {
      if (this.open) this.pending = [...this.value];
    }
  }

  private choose(column: number, option: PickerOption): void {
    if (this.disabled) return;
    const next = [...this.pending];
    while (next.length <= column) next.push('');
    next[column] = option.value;
    this.pending = next;
    this.emit('d-change', { value: next, column, option: option.value });
  }

  private confirm(): void {
    if (this.disabled) return;
    this.value = [...this.pending];
    this.emit('d-confirm', { value: this.value });
    if (this.closeOnConfirm) this.close(false);
  }

  private close(notify = true): void {
    this.open = false;
    if (notify) this.emit('d-cancel', { value: this.value });
  }

  private trapFocus = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab') return;
    const sheet = this.renderRoot.querySelector<HTMLElement>('.sheet');
    if (!sheet) return;
    const focusables = [
      ...sheet.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'),
    ].filter((node) => node.getClientRects().length > 0);
    if (!focusables.length) {
      event.preventDefault();
      return;
    }
    const active = (this.renderRoot as ShadowRoot).activeElement as HTMLElement | null;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (active === first || !active || !sheet.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !active || !sheet.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  };

  private onKey = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }
    this.trapFocus(event);
  };

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.#returnFocus = activeElementDeep();
        lockScroll();
        this.#scrollLocked = true;
        window.addEventListener('keydown', this.onKey);
        requestAnimationFrame(() => this.renderRoot.querySelector<HTMLElement>('.confirm')?.focus());
      } else {
        window.removeEventListener('keydown', this.onKey);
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
    window.removeEventListener('keydown', this.onKey);
    if (this.#scrollLocked) {
      unlockScroll();
      this.#scrollLocked = false;
    }
  }

  override render() {
    if (!this.open) return nothing;
    return html`
      <div class="overlay" @click=${(event: Event) => event.target === event.currentTarget && this.close()}>
        <div class="sheet" role="dialog" aria-modal="true" aria-label=${this.title}>
          <header class="head">
            <button type="button" class="cancel" @click=${this.close}>${this.cancelText}</button>
            <h2>${this.title}</h2>
            <button type="button" class="confirm" ?disabled=${this.disabled} @click=${this.confirm}>
              ${this.confirmText}
            </button>
          </header>
          <div class="body">
            ${this.columns.length === 0
              ? html`<div class="empty">No options</div>`
              : this.columns.map((column, index) => {
                  const selected = this.pending[index] ?? this.value[index] ?? '';
                  return html`
                    <div class="column" role="listbox" aria-label=${column.label ?? `${this.title} ${index + 1}`}>
                      ${column.label ? html`<span class="column-label">${column.label}</span>` : nothing}
                      <div class="wheel">
                        ${column.options.map(
                          (option) => html`
                            <button
                              type="button"
                              class="option"
                              role="option"
                              aria-selected=${selected === option.value}
                              ?disabled=${this.disabled}
                              @click=${() => this.choose(index, option)}
                            >
                              ${option.label}
                            </button>
                          `,
                        )}
                      </div>
                    </div>
                  `;
                })}
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-picker': MPicker;
  }
}
