import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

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

const sameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export type CalendarEventTone = 'indigo' | 'violet' | 'sky' | 'mint' | 'orange' | 'lemon' | 'pink';

export interface CalendarEvent {
  date: string;
  tone?: CalendarEventTone;
}

@customElement('d-date-picker')
export class DDatePicker extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
        vertical-align: middle;
      }
      .trigger {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-width: 200px;
        height: var(--ui-layout-desktop-control);
        padding: 0 11px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        font-size: 13px;
        text-align: left;
        transition:
          border-color var(--ui-duration-hover) var(--ui-ease-standard),
          background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .trigger:hover:not(:disabled) {
        border-color: var(--ui-color-border-strong);
      }
      .trigger:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .trigger .value {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .trigger .placeholder {
        color: var(--ui-color-text-subtle);
      }
      .trigger svg {
        flex: none;
        color: var(--ui-color-text-subtle);
      }
      .popover {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: var(--ui-z-popover);
        width: 272px;
        padding: 12px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-overlay);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        opacity: 0;
        visibility: hidden;
        transform: scale(0.98);
        transform-origin: top left;
        transition:
          opacity var(--ui-duration-popover) var(--ui-ease-standard),
          transform var(--ui-duration-popover) var(--ui-ease-standard),
          visibility 0s linear var(--ui-duration-popover);
      }
      :host([open]) .popover {
        opacity: 1;
        visibility: visible;
        transform: scale(1);
        transition-delay: 0s;
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }
      .month {
        font-size: 13px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .nav {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      .nav button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 6px;
        color: var(--ui-color-text-muted);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .nav button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .weekdays,
      .grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 1px;
      }
      .row {
        display: contents;
      }
      .weekdays span {
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        font-weight: 500;
        color: var(--ui-color-text-subtle);
        text-transform: uppercase;
        letter-spacing: 0.03em;
      }
      .day {
        position: relative;
        height: 32px;
        padding-bottom: 3px;
        border-radius: 7px;
        font-size: 12px;
        color: var(--ui-color-text);
        font-variant-numeric: tabular-nums;
        transition:
          background-color var(--ui-duration-hover) var(--ui-ease-standard),
          color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .event-dots {
        position: absolute;
        left: 50%;
        bottom: 2px;
        display: inline-flex;
        gap: 2px;
        transform: translateX(-50%);
        pointer-events: none;
      }
      .event-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--ui-color-accent-indigo);
      }
      .event-dot.tone-violet {
        background: var(--ui-color-accent-violet);
      }
      .event-dot.tone-sky {
        background: var(--ui-color-accent-sky);
      }
      .event-dot.tone-mint {
        background: var(--ui-color-accent-mint);
      }
      .event-dot.tone-orange {
        background: var(--ui-color-accent-orange);
      }
      .event-dot.tone-lemon {
        background: var(--ui-color-accent-lemon);
      }
      .event-dot.tone-pink {
        background: var(--ui-color-accent-pink);
      }
      .day[aria-selected='true'] .event-dot {
        background: var(--ui-color-primary-on);
      }
      .day:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .day[data-outside='true'] {
        color: var(--ui-color-text-subtle);
        opacity: 0.6;
      }
      .day[data-today='true']::after {
        content: '';
        position: absolute;
        left: 50%;
        top: 3px;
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
        opacity: 0.3;
        cursor: default;
      }
      .foot {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      .foot button {
        height: 26px;
        padding: 0 9px;
        border-radius: 6px;
        font-size: 12px;
        color: var(--ui-color-text-muted);
      }
      .foot button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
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
  @property({ attribute: false }) events: CalendarEvent[] = [];

  @state() private view = new Date();
  @state() private focusIso = '';

  private onDocPointer = (event: PointerEvent) => {
    if (this.open && !event.composedPath().includes(this)) this.close();
  };

  private onDocKey = (event: KeyboardEvent) => {
    if (!this.open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close(true);
    }
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        const selected = parse(this.value);
        const today = new Date();
        const date = selected ?? today;
        this.view = new Date(date.getFullYear(), date.getMonth(), 1);
        this.focusIso = iso(date);
        document.addEventListener('pointerdown', this.onDocPointer, true);
        document.addEventListener('keydown', this.onDocKey);
        requestAnimationFrame(() => this.focusDate(this.focusIso));
      } else {
        document.removeEventListener('pointerdown', this.onDocPointer, true);
        document.removeEventListener('keydown', this.onDocKey);
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onDocPointer, true);
    document.removeEventListener('keydown', this.onDocKey);
  }

  private close(restore = false) {
    if (!this.open) return;
    this.open = false;
    this.emit('d-open-change', { open: false });
    if (restore) this.renderRoot.querySelector<HTMLButtonElement>('.trigger')?.focus();
  }

  private focusDate(value: string) {
    this.renderRoot.querySelector<HTMLButtonElement>(`[data-date="${value}"]`)?.focus();
  }

  private choose(date: Date) {
    const value = iso(date);
    if (this.isDisabled(date)) return;
    this.value = value;
    this.emit('d-change', { value, date });
    this.close(true);
  }

  private isDisabled(date: Date): boolean {
    const value = iso(date);
    if (this.min && value < this.min) return true;
    if (this.max && value > this.max) return true;
    return false;
  }

  private shiftMonth(delta: number) {
    this.view = new Date(this.view.getFullYear(), this.view.getMonth() + delta, 1);
  }

  private onGridKey(event: KeyboardEvent) {
    const current = parse(this.focusIso) ?? new Date();
    let next = current;
    if (event.key === 'ArrowLeft') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 1);
    else if (event.key === 'ArrowRight') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + 1);
    else if (event.key === 'ArrowUp') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 7);
    else if (event.key === 'ArrowDown') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + 7);
    else if (event.key === 'Home') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - current.getDay());
    else if (event.key === 'End') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + (6 - current.getDay()));
    else if (event.key === 'PageUp' || event.key === 'PageDown') {
      const delta = event.key === 'PageUp' ? -1 : 1;
      next = new Date(current.getFullYear(), current.getMonth() + delta, current.getDate());
      this.shiftMonth(delta);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.choose(current);
      return;
    } else {
      return;
    }
    event.preventDefault();
    this.focusIso = iso(next);
    if (next.getMonth() !== this.view.getMonth() || next.getFullYear() !== this.view.getFullYear()) {
      this.view = new Date(next.getFullYear(), next.getMonth(), 1);
    }
    requestAnimationFrame(() => this.focusDate(this.focusIso));
  }

  private cells(): Date[] {
    const first = new Date(this.view.getFullYear(), this.view.getMonth(), 1);
    const start = new Date(first.getFullYear(), first.getMonth(), 1 - first.getDay());
    return Array.from({ length: 42 }).map((_, index) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + index));
  }

  private eventsFor(value: string): CalendarEvent[] {
    return this.events.filter((event) => event.date === value).slice(0, 3);
  }

  private display(): string {
    const date = parse(this.value);
    if (!date) return '';
    return new Intl.DateTimeFormat(this.locale, { year: 'numeric', month: 'short', day: 'numeric' }).format(date);
  }

  override render() {
    const today = new Date();
    const cells = this.cells();
    const weekdays = Array.from({ length: 7 }).map((_, index) =>
      new Intl.DateTimeFormat(this.locale, { weekday: 'narrow' }).format(new Date(2024, 0, 7 + index)),
    );
    const monthTitle = new Intl.DateTimeFormat(this.locale, { month: 'long', year: 'numeric' }).format(this.view);
    const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, index) => cells.slice(index * 7, index * 7 + 7));
    return html`
      <button
        class="trigger"
        type="button"
        ?disabled=${this.disabled}
        aria-haspopup="dialog"
        aria-expanded=${this.open ? 'true' : 'false'}
        @click=${() => {
          if (this.disabled) return;
          this.open = !this.open;
          this.emit('d-open-change', { open: this.open });
        }}
      >
        <span class="sr-only">${this.label || 'Choose date'}: </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15" rx="2.5"></rect>
          <path d="M8 3.5V7M16 3.5V7M3.5 10h17"></path>
        </svg>
        <span class="value ${this.value ? '' : 'placeholder'}">${this.value ? this.display() : this.placeholder}</span>
      </button>
      <div class="popover" part="panel" role="dialog" aria-label=${this.label || 'Calendar'}>
        <div class="head">
          <span class="month">${monthTitle}</span>
          <span class="nav">
            <button type="button" aria-label="Previous month" @click=${() => this.shiftMonth(-1)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m14.5 6-6 6 6 6"></path></svg>
            </button>
            <button type="button" aria-label="Next month" @click=${() => this.shiftMonth(1)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m9.5 6 6 6-6 6"></path></svg>
            </button>
          </span>
        </div>
        <div class="weekdays" aria-hidden="true">
          ${weekdays.map((day) => html`<span>${day}</span>`)}
        </div>
        <div class="grid" role="grid" aria-label=${this.label || 'Calendar'} @keydown=${this.onGridKey}>
          ${weeks.map(
            (row) => html`<div class="row" role="row">
              ${row.map((date) => {
                const value = iso(date);
                const outside = date.getMonth() !== this.view.getMonth();
                return html`<button
                  class="day"
                  type="button"
                  role="gridcell"
                  data-date=${value}
                  data-outside=${outside ? 'true' : 'false'}
                  data-today=${sameDay(date, today) ? 'true' : 'false'}
                  aria-selected=${value === this.value ? 'true' : 'false'}
                  tabindex=${value === this.focusIso ? 0 : -1}
                  ?disabled=${this.isDisabled(date)}
                  @click=${() => this.choose(date)}
                >
                  ${date.getDate()}
                  ${this.eventsFor(value).length
                    ? html`<span class="event-dots" aria-hidden="true">
                        ${this.eventsFor(value).map(
                          (event) => html`<span class=${`event-dot tone-${event.tone ?? 'indigo'}`}></span>`,
                        )}
                      </span>`
                    : ''}
                </button>`;
              })}
            </div>`,
          )}
        </div>
        <div class="foot">
          <button type="button" @click=${() => this.choose(new Date())}>${this.locale.startsWith('zh') ? '今天' : 'Today'}</button>
          <button type="button" @click=${() => this.close(true)}>${this.locale.startsWith('zh') ? '关闭' : 'Close'}</button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-date-picker': DDatePicker;
  }
}
