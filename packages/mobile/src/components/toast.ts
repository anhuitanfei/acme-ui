import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

interface MobileToastItem {
  id: number;
  message: string;
}

@customElement('m-toast-stack')
export class MToastStack extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: fixed;
        top: calc(env(safe-area-inset-top, 0px) + 58px);
        left: 50%;
        transform: translateX(-50%);
        z-index: var(--ui-z-toast);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--ui-space-2);
        pointer-events: none;
        width: max-content;
        max-width: calc(100% - 32px);
      }
      :host([placement='bottom']) {
        top: auto;
        bottom: calc(env(safe-area-inset-bottom, 0px) + 16px);
        flex-direction: column-reverse;
      }
      .toast {
        padding: 10px 16px;
        border-radius: 12px;
        background: rgb(0 0 0 / 0.82);
        color: #ffffff;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        text-align: center;
        box-shadow: var(--ui-shadow-3);
        backdrop-filter: blur(20px) saturate(180%);
        -webkit-backdrop-filter: blur(20px) saturate(180%);
        animation: toast-in var(--ui-duration-base) var(--ui-ease-emphasized);
        pointer-events: auto;
      }
      :host([placement='bottom']) .toast {
        animation-name: toast-up;
      }
      .toast.leaving {
        animation: toast-out var(--ui-duration-fast) var(--ui-ease-standard) forwards;
      }
      :host([placement='bottom']) .toast.leaving {
        animation-name: toast-down;
      }
      @keyframes toast-in {
        from {
          opacity: 0;
          transform: translateY(-8px) scale(0.96);
        }
      }
      @keyframes toast-up {
        from {
          opacity: 0;
          transform: translateY(8px) scale(0.96);
        }
      }
      @keyframes toast-out {
        to {
          opacity: 0;
          transform: translateY(-6px);
        }
      }
      @keyframes toast-down {
        to {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .toast,
        .toast.leaving {
          animation: fade-in var(--ui-duration-fast) linear forwards;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
          }
        }
      }
    `,
  ];

  @property({ reflect: true }) placement: 'top' | 'bottom' = 'top';
  @state() private items: MobileToastItem[] = [];
  #next = 1;

  push(message: string, duration = 2400): number {
    const id = this.#next++;
    this.items = [...this.items, { id, message }].slice(-3);
    window.setTimeout(() => this.dismiss(id), duration);
    return id;
  }

  dismiss(id: number): void {
    const node = this.renderRoot.querySelector<HTMLElement>(`[data-id="${id}"]`);
    node?.classList.add('leaving');
    window.setTimeout(() => {
      this.items = this.items.filter((item) => item.id !== id);
    }, 160);
  }

  override render() {
    return html`${this.items.map(
      (item) => html`<div class="toast" data-id=${item.id} role="status" aria-live="polite">${item.message}</div>`,
    )}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-toast-stack': MToastStack;
  }
}
