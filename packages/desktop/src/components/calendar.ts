import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface CalendarOccurrence {
  id: string;
  date: string;
  title: string;
  tone?: 'accent' | 'success' | 'warning' | 'danger';
}

const iso = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const parse = (value: string): Date => {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return new Date();
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
};

const addDays = (date: Date, days: number): Date => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

@customElement('d-calendar')
export class DCalendar extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .card {
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
        overflow: hidden;
      }
      .head {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        padding: 10px 12px;
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .month {
        font-size: 14px;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      .spacer {
        flex: 1;
      }
      .nav {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 7px;
        color: var(--ui-color-text-muted);
      }
      .nav:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .today {
        height: 26px;
        padding: 0 9px;
        border-radius: 7px;
        border: 1px solid var(--ui-color-border);
        font-size: 11px;
        color: var(--ui-color-text-muted);
      }
      .today:hover {
        border-color: var(--ui-color-border-strong);
        color: var(--ui-color-text);
      }
      .views {
        display: inline-flex;
        padding: 2px;
        border-radius: 8px;
        background: var(--ui-color-surface-muted);
      }
      .views button {
        height: 22px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 10px;
        color: var(--ui-color-text-muted);
      }
      .views button[aria-pressed='true'] {
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        box-shadow: var(--ui-shadow-1);
      }
      .weekdays,
      .grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
      }
      .row {
        display: contents;
      }
      .weekdays {
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .weekdays span {
        padding: 7px 0;
        text-align: center;
        font-size: 10px;
        font-weight: 500;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
      }
      .cell {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 2px;
        min-height: 68px;
        padding: 5px 6px;
        border-right: 1px solid var(--ui-color-separator);
        border-bottom: 1px solid var(--ui-color-separator);
        text-align: left;
        background: transparent;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .cell:nth-child(7n) {
        border-right: 0;
      }
      .cell:hover {
        background: color-mix(in srgb, var(--ui-color-text) 3%, transparent);
      }
      .cell:focus-visible {
        outline-offset: -2px;
      }
      .cell[data-outside='true'] .day {
        color: var(--ui-color-text-subtle);
      }
      .cell[data-selected='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 7%, transparent);
      }
      .day {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: var(--ui-radius-full);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-text);
      }
      .cell[data-today='true'] .day {
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
        font-weight: 600;
      }
      .event {
        display: block;
        padding: 1px 5px;
        border-radius: 4px;
        font-size: 9px;
        line-height: 14px;
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-primary) 10%, transparent);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .event.success {
        background: color-mix(in srgb, var(--ui-color-success) 12%, transparent);
      }
      .event.warning {
        background: color-mix(in srgb, var(--ui-color-warning) 13%, transparent);
      }
      .event.danger {
        background: color-mix(in srgb, var(--ui-color-danger) 11%, transparent);
      }
      .more {
        padding-left: 4px;
        font-size: 9px;
        color: var(--ui-color-text-subtle);
      }
      .week {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        min-height: 220px;
      }
      .wcol {
        min-width: 0;
        border-right: 1px solid var(--ui-color-separator);
        padding: 8px 6px;
      }
      .wcol:last-child {
        border-right: 0;
      }
      .wcol[data-today='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 4%, transparent);
      }
      .whead {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
        margin-bottom: 8px;
        padding-bottom: 6px;
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .whead span:first-child {
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: var(--ui-tracking-caps);
        color: var(--ui-color-text-subtle);
      }
      .whead span:last-child {
        font-size: 12px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .wlist {
        display: grid;
        gap: 4px;
      }
      .witem {
        display: block;
        padding: 4px 6px;
        border-radius: 5px;
        font-size: 9px;
        line-height: 13px;
        text-align: left;
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-primary) 10%, transparent);
      }
      .witem.success {
        background: color-mix(in srgb, var(--ui-color-success) 12%, transparent);
      }
      .witem.warning {
        background: color-mix(in srgb, var(--ui-color-warning) 13%, transparent);
      }
      .witem.danger {
        background: color-mix(in srgb, var(--ui-color-danger) 11%, transparent);
      }
      .wempty {
        font-size: 9px;
        color: var(--ui-color-text-subtle);
        text-align: center;
        padding-top: 6px;
      }
      @media (max-width: 720px) {
        .cell {
          min-height: 56px;
        }
        .event {
          display: none;
        }
        .week {
          min-height: 180px;
        }
      }
    `,
  ];

  @property() value = '';
  @property({ reflect: true }) view: 'month' | 'week' = 'month';
  @property({ attribute: false }) events: CalendarOccurrence[] = [];
  @property() locale = 'en-US';
  @property({ type: Boolean, attribute: 'show-view-switch' }) showViewSwitch = true;
  @property({ attribute: 'month-label' }) monthLabel = 'Month';
  @property({ attribute: 'week-label' }) weekLabel = 'Week';
  @property({ attribute: 'today-label' }) todayLabel = 'Today';

  @state() private cursor = new Date();
  @state() private selected = '';

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('value') && this.value) {
      this.selected = this.value;
      this.cursor = parse(this.value);
    }
  }

  override firstUpdated(): void {
    if (!this.selected) {
      const today = new Date();
      this.cursor = today;
      this.selected = iso(today);
    }
  }

  private get weekStart(): number {
    return this.locale.startsWith('zh') ? 1 : 0;
  }

  private describe(): string {
    const options: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };
    if (this.view === 'week') {
      const start = this.weekDays()[0];
      const end = addDays(start, 6);
      const fmt = new Intl.DateTimeFormat(this.locale, { month: 'short', day: 'numeric' });
      return `${fmt.format(start)} – ${fmt.format(end)}, ${end.getFullYear()}`;
    }
    return new Intl.DateTimeFormat(this.locale, options).format(this.cursor);
  }

  private weekDays(): Date[] {
    const day = this.cursor.getDay();
    const diff = (day - this.weekStart + 7) % 7;
    const start = addDays(this.cursor, -diff);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }

  private monthDays(): Date[] {
    const first = new Date(this.cursor.getFullYear(), this.cursor.getMonth(), 1);
    const diff = (first.getDay() - this.weekStart + 7) % 7;
    const start = addDays(first, -diff);
    return Array.from({ length: 42 }, (_, i) => addDays(start, i));
  }

  private weekdayLabels(): string[] {
    const base = new Date(2024, 0, 1);
    const offset = (base.getDay() - this.weekStart + 7) % 7;
    return Array.from({ length: 7 }, (_, i) =>
      new Intl.DateTimeFormat(this.locale, { weekday: 'short' }).format(addDays(base, i - offset)),
    );
  }

  private eventsOn(date: string): CalendarOccurrence[] {
    return this.events.filter((event) => event.date === date);
  }

  private select(date: string) {
    this.selected = date;
    this.value = date;
    this.emit('d-change', { date });
  }

  private move(days: number) {
    const next = addDays(parse(this.selected), days);
    this.cursor = next;
    this.select(iso(next));
    requestAnimationFrame(() => this.renderRoot.querySelector<HTMLElement>(`[data-date="${iso(next)}"]`)?.focus());
  }

  private changeMonth(delta: number) {
    this.cursor = new Date(this.cursor.getFullYear(), this.cursor.getMonth() + delta, 1);
    this.emit('d-month-change', { month: `${this.cursor.getFullYear()}-${String(this.cursor.getMonth() + 1).padStart(2, '0')}` });
  }

  private onGridKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.move(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.move(-1);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.move(7);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.move(-7);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.move(-((parse(this.selected).getDay() - this.weekStart + 7) % 7));
    } else if (event.key === 'End') {
      event.preventDefault();
      this.move(6 - ((parse(this.selected).getDay() - this.weekStart + 7) % 7));
    } else if (event.key === 'PageUp' || event.key === 'PageDown') {
      event.preventDefault();
      this.cursor = new Date(this.cursor.getFullYear(), this.cursor.getMonth() + (event.key === 'PageDown' ? 1 : -1), this.cursor.getDate());
      this.select(iso(this.cursor));
    }
  };

  override render() {
    const today = iso(new Date());
    const days = this.monthDays();
    const weeks = Array.from({ length: Math.ceil(days.length / 7) }, (_, index) => days.slice(index * 7, index * 7 + 7));
    const week = this.weekDays();
    return html`
      <div class="card" part="calendar">
        <div class="head">
          <button class="nav" type="button" aria-label="Previous" @click=${() => (this.view === 'week' ? this.move(-7) : this.changeMonth(-1))}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m15 6-6 6 6 6"></path></svg>
          </button>
          <span class="month">${this.describe()}</span>
          <span class="spacer"></span>
          ${this.showViewSwitch
            ? html`<span class="views">
                <button type="button" aria-pressed=${this.view === 'month' ? 'true' : 'false'} @click=${() => this.emit('d-view', { view: 'month' })}>${this.monthLabel}</button>
                <button type="button" aria-pressed=${this.view === 'week' ? 'true' : 'false'} @click=${() => this.emit('d-view', { view: 'week' })}>${this.weekLabel}</button>
              </span>`
            : nothing}
          <button class="today" type="button" @click=${() => this.select(today)}>${this.todayLabel}</button>
          <button class="nav" type="button" aria-label="Next" @click=${() => (this.view === 'week' ? this.move(7) : this.changeMonth(1))}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>
          </button>
        </div>
        ${this.view === 'month'
          ? html`
              <div class="weekdays">${this.weekdayLabels().map((label) => html`<span>${label}</span>`)}</div>
              <div class="grid" role="grid" aria-label=${this.describe()} @keydown=${this.onGridKey}>
                ${weeks.map(
                  (row) => html`<div class="row" role="row">
                    ${row.map((date) => {
                      const key = iso(date);
                      const outside = date.getMonth() !== this.cursor.getMonth();
                      const events = this.eventsOn(key);
                      return html`<button
                        class="cell"
                        type="button"
                        role="gridcell"
                        data-date=${key}
                        data-outside=${outside ? 'true' : 'false'}
                        data-today=${key === today ? 'true' : 'false'}
                        data-selected=${key === this.selected ? 'true' : 'false'}
                        aria-selected=${key === this.selected ? 'true' : 'false'}
                        tabindex=${key === this.selected ? 0 : -1}
                        @click=${() => this.select(key)}
                      >
                        <span class="day">${date.getDate()}</span>
                        ${events.slice(0, 2).map(
                          (event) => html`<span class=${`event ${event.tone ?? ''}`} @click=${(click: MouseEvent) => {
                            click.stopPropagation();
                            this.emit('d-event', { event });
                          }}>${event.title}</span>`,
                        )}
                        ${events.length > 2 ? html`<span class="more">+${events.length - 2} more</span>` : nothing}
                      </button>`;
                    })}
                  </div>`,
                )}
              </div>`
          : html`<div class="week" role="group" aria-label=${this.describe()} @keydown=${this.onGridKey}>
              ${week.map((date) => {
                const key = iso(date);
                const events = this.eventsOn(key);
                return html`<div class="wcol" data-date=${key} data-today=${key === today ? 'true' : 'false'}>
                  <div class="whead">
                    <span>${new Intl.DateTimeFormat(this.locale, { weekday: 'short' }).format(date)}</span>
                    <span>${date.getDate()}</span>
                  </div>
                  <div class="wlist">
                    ${events.length
                      ? events.map(
                          (event) => html`<button class=${`witem ${event.tone ?? ''}`} type="button" @click=${() => this.emit('d-event', { event })}>${event.title}</button>`,
                        )
                      : html`<span class="wempty">—</span>`}
                  </div>
                </div>`;
              })}
            </div>`}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-calendar': DCalendar;
  }
}
