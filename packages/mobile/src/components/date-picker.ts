import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

const iso = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const parse = (value: string): Date | null => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
};

@customElement('m-date-picker')
export class MDatePicker extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 44px;
        padding: 0 16px;
        background: var(--ui-color-grouped-surface);
        text-align: left;
        color: var(--ui-color-label);
      }
      .row::after {
        content: '';
        position: absolute;
        left: 16px;
        right: 0;
        bottom: 0;
        height: 1px;
        background: var(--ui-color-separator);
      }
      :host(:last-child) .row::after {
        display: none;
      }
      .row:disabled {
        opacity: 0.4;
      }
      .body {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex: 1;
        min-width: 0;
      }
      .label {
        display: block;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        font-weight: 400;
      }
      .value {
        display: block;
        overflow: hidden;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label-3);
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value.set {
        color: var(--ui-color-label-2);
      }
      .chevron {
        flex: none;
        color: var(--ui-color-label-3);
      }
      .scrim {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        display: flex;
        align-items: flex-end;
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-popover) var(--ui-ease-standard);
      }
      :host(:not([open])) .scrim {
        display: none;
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        width: 100%;
        padding: 8px 16px calc(16px + env(safe-area-inset-bottom, 0px));
        border-radius: 12px 12px 0 0;
        background: var(--ui-color-surface-raised);
        animation: panel-up var(--ui-duration-slow) var(--ui-ease-emphasized);
      }
      @keyframes panel-up {
        from {
          transform: translateY(100%);
        }
      }
      .grabber {
        display: block;
        width: 36px;
        height: 5px;
        margin: 0 auto 10px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-grabber);
      }
      .head {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 44px;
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
        margin: -6px -6px -6px 0;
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
      .month {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        min-height: 44px;
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        letter-spacing: var(--ui-tracking-headline);
        font-weight: 600;
        color: var(--ui-color-label);
      }
      .nav {
        display: inline-flex;
        gap: 4px;
      }
      .nav button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        color: var(--ui-color-primary);
      }
      .nav button:active {
        background: var(--ui-color-fill-3);
      }
      .weekdays,
      .grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0;
      }
      .weekdays span {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 28px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        font-weight: 500;
        letter-spacing: var(--ui-tracking-footnote);
        text-transform: uppercase;
        color: var(--ui-color-label-2);
      }
      .day {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: 0 auto;
        border-radius: var(--ui-radius-full);
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-label);
      }
      .day:active:not(:disabled) {
        background: var(--ui-color-fill-3);
      }
      .day[data-outside='true'] {
        opacity: 0.35;
      }
      .day[data-today='true']::after {
        content: '';
        position: absolute;
        bottom: 6px;
        left: 50%;
        width: 3px;
        height: 3px;
        margin-left: -1.5px;
        border-radius: 50%;
        background: var(--ui-color-primary);
      }
      .day[aria-selected='true'] {
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      .day[aria-selected='true']::after {
        background: var(--ui-color-primary-on);
      }
      .day:disabled {
        opacity: 0.25;
      }
      .foot {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      .foot button {
        flex: 1;
        height: 44px;
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-fill-3);
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        font-weight: 500;
        color: var(--ui-color-label);
      }
      .foot button.primary {
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      @media (prefers-reduced-motion: reduce) {
        .scrim,
        .panel {
          animation: fade-in var(--ui-duration-fast) linear;
        }
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @property() value = '';
  @property() label = '';
  @property() placeholder = 'Select date';
  @property() min = '';
  @property() max = '';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() locale = 'en-US';

  @state() private view = new Date();
  #returnFocus: HTMLElement | null = null;

  private onDocKey = (event: KeyboardEvent) => {
    if (this.open && event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        const selected = parse(this.value) ?? new Date();
        this.view = new Date(selected.getFullYear(), selected.getMonth(), 1);
        this.#returnFocus = document.activeElement as HTMLElement | null;
        document.addEventListener('keydown', this.onDocKey);
        requestAnimationFrame(() => {
          this.renderRoot.querySelector<HTMLElement>('.close')?.focus();
        });
      } else {
        document.removeEventListener('keydown', this.onDocKey);
        this.#returnFocus?.focus?.();
        this.#returnFocus = null;
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this.onDocKey);
  }

  private close() {
    if (!this.open) return;
    this.open = false;
    this.emit('m-close', {});
  }

  private choose(date: Date) {
    if (this.isDisabled(date)) return;
    this.value = iso(date);
    this.emit('m-change', { value: this.value, date });
    this.close();
  }

  private isDisabled(date: Date): boolean {
    const value = iso(date);
    if (this.min && value < this.min) return true;
    if (this.max && value > this.max) return true;
    return false;
  }

  private cells(): Date[] {
    const first = new Date(this.view.getFullYear(), this.view.getMonth(), 1);
    const start = new Date(first.getFullYear(), first.getMonth(), 1 - first.getDay());
    return Array.from({ length: 42 }).map((_, index) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + index));
  }

  private display(): string {
    const date = parse(this.value);
    return date
      ? new Intl.DateTimeFormat(this.locale, { year: 'numeric', month: 'short', day: 'numeric' }).format(date)
      : this.placeholder;
  }

  override render() {
    const today = new Date();
    const monthTitle = new Intl.DateTimeFormat(this.locale, { month: 'long', year: 'numeric' }).format(this.view);
    const weekdays = Array.from({ length: 7 }).map((_, index) =>
      new Intl.DateTimeFormat(this.locale, { weekday: 'narrow' }).format(new Date(2024, 0, 7 + index)),
    );
    return html`
      <button
        class="row"
        type="button"
        ?disabled=${this.disabled}
        aria-haspopup="dialog"
        aria-expanded=${this.open ? 'true' : 'false'}
        @click=${() => {
          if (this.disabled) return;
          this.open = true;
          this.emit('m-open-change', { open: true });
        }}
      >
        <span class="body">
          ${this.label ? html`<span class="label">${this.label}</span>` : ''}
          <span class=${`value ${this.value ? 'set' : ''}`}>${this.display()}</span>
        </span>
        <svg class="chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m9 5 7 7-7 7"></path></svg>
      </button>
      <div class="scrim" @click=${(event: MouseEvent) => {
        if (event.target === event.currentTarget) this.close();
      }}>
        <div class="panel" role="dialog" aria-modal="true" aria-label=${this.label || 'Choose date'}>
          <span class="grabber" aria-hidden="true"></span>
          <div class="head">
            <span class="title">${this.label || 'Choose date'}</span>
            <button class="close" type="button" aria-label="Close" @click=${this.close}>
              <span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>
              </span>
            </button>
          </div>
          <div class="month">
            <span>${monthTitle}</span>
            <span class="nav">
              <button type="button" aria-label="Previous month" @click=${() => (this.view = new Date(this.view.getFullYear(), this.view.getMonth() - 1, 1))}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m14.5 6-6 6 6 6"></path></svg>
              </button>
              <button type="button" aria-label="Next month" @click=${() => (this.view = new Date(this.view.getFullYear(), this.view.getMonth() + 1, 1))}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m9.5 6 6 6-6 6"></path></svg>
              </button>
            </span>
          </div>
          <div class="weekdays" aria-hidden="true">${weekdays.map((day) => html`<span>${day}</span>`)}</div>
          <div class="grid">
            ${this.cells().map((date) => {
              const value = iso(date);
              const outside = date.getMonth() !== this.view.getMonth();
              return html`<button
                class="day"
                type="button"
                data-date=${value}
                data-outside=${outside ? 'true' : 'false'}
                data-today=${iso(date) === iso(today) ? 'true' : 'false'}
                aria-selected=${value === this.value ? 'true' : 'false'}
                ?disabled=${this.isDisabled(date)}
                @click=${() => this.choose(date)}
              >
                ${date.getDate()}
              </button>`;
            })}
          </div>
          <div class="foot">
            <button type="button" @click=${() => (this.view = new Date(today.getFullYear(), today.getMonth(), 1))}>${this.locale.startsWith('zh') ? '今天' : 'Today'}</button>
            <button class="primary" type="button" @click=${() => this.choose(today)}>${this.locale.startsWith('zh') ? '选择今天' : 'Select today'}</button>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-date-picker': MDatePicker;
  }
}
