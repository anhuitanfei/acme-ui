import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export type NotificationTone = 'info' | 'success' | 'warning' | 'danger';

export interface NotificationOptions {
  title: string;
  description?: string;
  tone?: NotificationTone;
  duration?: number;
  action?: string;
}

interface NotificationItem extends Required<Pick<NotificationOptions, 'title'>> {
  id: number;
  description: string;
  tone: NotificationTone;
  duration: number;
  action: string;
}

const ICONS: Record<NotificationTone, string> = {
  info: '<circle cx="12" cy="12" r="8.5"></circle><path d="M12 11v5M12 8h.01"></path>',
  success: '<circle cx="12" cy="12" r="8.5"></circle><path d="m8.5 12 2.3 2.3 4.7-4.8"></path>',
  warning: '<path d="M12 3.5 21 20H3z"></path><path d="M12 9.5v4.5M12 17.2h.01"></path>',
  danger: '<circle cx="12" cy="12" r="8.5"></circle><path d="M12 8v4.5M12 16h.01"></path>',
};

@customElement('d-notification')
export class DNotification extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: var(--ui-z-toast);
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 340px;
        pointer-events: none;
      }
      .card {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 13px 14px 14px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        overflow: hidden;
        animation: slide-in var(--ui-duration-base) var(--ui-ease-emphasized);
        pointer-events: auto;
      }
      .card.leaving {
        animation: slide-out var(--ui-duration-fast) var(--ui-ease-standard) forwards;
      }
      @keyframes slide-in {
        from {
          opacity: 0;
          transform: translateX(14px) scale(0.98);
        }
      }
      @keyframes slide-out {
        to {
          opacity: 0;
          transform: translateX(14px);
        }
      }
      .icon {
        display: inline-flex;
        flex: none;
        margin-top: 1px;
      }
      .info .icon {
        color: var(--ui-color-info);
      }
      .success .icon {
        color: var(--ui-color-success);
      }
      .warning .icon {
        color: var(--ui-color-warning);
      }
      .danger .icon {
        color: var(--ui-color-danger);
      }
      .body {
        flex: 1;
        min-width: 0;
      }
      .title {
        display: block;
        font-size: 13px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .desc {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-muted);
      }
      .action {
        margin-top: 7px;
        height: 24px;
        padding: 0 8px;
        border-radius: 6px;
        border: 1px solid var(--ui-color-border);
        font-size: 11px;
        color: var(--ui-color-text);
      }
      .action:hover {
        border-color: var(--ui-color-border-strong);
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        flex: none;
        border-radius: var(--ui-radius-full);
        color: var(--ui-color-text-subtle);
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .progress {
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: 100%;
        transform-origin: left;
        background: color-mix(in srgb, var(--ui-color-primary) 50%, transparent);
        animation: tick linear forwards;
      }
      .success .progress {
        background: color-mix(in srgb, var(--ui-color-success) 55%, transparent);
      }
      .warning .progress {
        background: color-mix(in srgb, var(--ui-color-warning) 55%, transparent);
      }
      .danger .progress {
        background: color-mix(in srgb, var(--ui-color-danger) 55%, transparent);
      }
      .card:hover .progress {
        animation-play-state: paused;
      }
      @keyframes tick {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }
      :host([inline]) {
        position: relative;
        inset: auto;
        width: 100%;
      }
      @media (prefers-reduced-motion: reduce) {
        .card {
          animation-duration: 0.01ms;
        }
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) inline = false;

  @state() private items: NotificationItem[] = [];

  #next = 1;
  #timers = new Map<number, number>();

  push(options: NotificationOptions): number {
    const id = this.#next++;
    const duration = options.duration ?? 5000;
    const next = [...this.items, {
      id,
      title: options.title,
      description: options.description ?? '',
      tone: options.tone ?? 'info',
      duration,
      action: options.action ?? '',
    }];
    if (next.length > 3) {
      const overflow = next.splice(0, next.length - 3);
      overflow.forEach((item) => {
        const timer = this.#timers.get(item.id);
        if (timer) window.clearTimeout(timer);
        this.#timers.delete(item.id);
      });
    }
    this.items = next;
    if (duration > 0) this.#timers.set(id, window.setTimeout(() => this.dismiss(id), duration));
    return id;
  }

  dismiss(id: number): void {
    const timer = this.#timers.get(id);
    if (timer) window.clearTimeout(timer);
    this.#timers.delete(id);
    this.renderRoot.querySelector<HTMLElement>(`[data-id="${id}"]`)?.classList.add('leaving');
    window.setTimeout(() => {
      this.items = this.items.filter((item) => item.id !== id);
    }, 180);
    this.emit('d-close', { id });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#timers.forEach((timer) => window.clearTimeout(timer));
    this.#timers.clear();
  }

  override render() {
    return html`
      ${this.items.map(
        (item) => html`<div class=${`card ${item.tone}`} data-id=${item.id} role="alert">
          <span class="icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" .innerHTML=${ICONS[item.tone]}></svg>
          </span>
          <span class="body">
            <span class="title">${item.title}</span>
            ${item.description ? html`<span class="desc">${item.description}</span>` : nothing}
            ${item.action
              ? html`<button class="action" type="button" @click=${() => this.emit('d-action', { id: item.id, item })}>${item.action}</button>`
              : nothing}
          </span>
          <button class="close" type="button" aria-label="Dismiss notification" @click=${() => this.dismiss(item.id)}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
          </button>
          ${item.duration > 0
            ? html`<span class="progress" style=${`animation-duration:${item.duration}ms`} aria-hidden="true"></span>`
            : nothing}
        </div>`,
      )}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-notification': DNotification;
  }
}
