import { html, css, type PropertyValues } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { emit, nextId } from '../internal/utils.js';

export type DialogSize = 'sm' | 'md' | 'lg';

/**
 * `<ui-dialog>` — modal built on the native <dialog> element.
 * Native focus trapping + Escape handling; desktop is centered, <=640px viewport
 * becomes a full-height sheet.
 *
 * @slot - Dialog body
 * @slot header-actions - Extra actions beside the close button
 * @slot footer - Dialog footer actions
 * @fires ui-close - Emitted after the dialog closes
 */
@customElement('ui-dialog')
export class UiDialog extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: contents;
      }

      dialog {
        padding: 0;
        border: 0;
        background: transparent;
        inline-size: 100%;
        max-inline-size: min(92vw, 35rem);
        max-block-size: min(85vh, 45rem);
        margin: auto;
        color: var(--ui-color-text, #0f172a);
      }

      :host([size='sm']) dialog {
        max-inline-size: min(92vw, 26rem);
      }

      :host([size='lg']) dialog {
        max-inline-size: min(94vw, 48rem);
      }

      dialog::backdrop {
        background: var(--ui-color-overlay, rgb(15 23 42 / 0.5));
        backdrop-filter: blur(6px);
        animation: ui-dialog-backdrop-in var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      .panel {
        display: flex;
        flex-direction: column;
        max-block-size: inherit;
        background: var(--ui-color-surface, #fff);
        border-radius: var(--ui-radius-xl, 24px);
        box-shadow: var(--ui-shadow-4, 0 20px 25px rgb(15 23 42 / 0.15));
        overflow: hidden;
        animation: ui-dialog-in var(--ui-duration-slow, 320ms) var(--ui-ease-spring, ease);
      }

      .drag-handle {
        display: none;
      }

      header {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3, 12px);
        padding: var(--ui-space-4, 16px) var(--ui-space-5, 20px);
        border-block-end: 1px solid var(--ui-color-border, #e2e8f0);
      }

      .title {
        flex: 1 1 auto;
        min-inline-size: 0;
        margin: 0;
        font-size: var(--ui-text-lg, 1.125rem);
        font-weight: var(--ui-font-weight-semibold, 600);
        line-height: var(--ui-leading-snug, 1.375);
        overflow-wrap: anywhere;
      }

      .actions {
        display: inline-flex;
        align-items: center;
        gap: var(--ui-space-2, 8px);
        flex: none;
      }

      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 2rem;
        block-size: 2rem;
        padding: 0;
        border: 0;
        border-radius: var(--ui-radius-full, 9999px);
        background: transparent;
        color: var(--ui-color-text-muted, #475569);
        cursor: pointer;
        flex: none;
      }

      .close:hover {
        background: var(--ui-color-neutral-soft, #f1f5f9);
      }

      .close:focus-visible {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: 2px;
      }

      .body {
        padding: var(--ui-space-5, 20px);
        overflow-y: auto;
        overscroll-behavior: contain;
        font-size: var(--ui-text-sm, 0.875rem);
        line-height: var(--ui-leading-normal, 1.5);
        color: var(--ui-color-text-muted, #475569);
      }

      footer {
        display: flex;
        justify-content: flex-end;
        gap: var(--ui-space-2, 8px);
        padding: var(--ui-space-4, 16px) var(--ui-space-5, 20px);
        border-block-start: 1px solid var(--ui-color-border, #e2e8f0);
        background: var(--ui-color-surface-muted, #f8fafc);
      }

      footer[hidden] {
        display: none;
      }

      @keyframes ui-dialog-in {
        from {
          opacity: 0;
          transform: translateY(8px) scale(0.96);
        }
      }

      @keyframes ui-dialog-backdrop-in {
        from {
          opacity: 0;
        }
      }

      @keyframes ui-dialog-sheet-in {
        from {
          transform: translateY(100%);
        }
      }

      @media (max-width: 640px) {
        dialog {
          inline-size: 100%;
          max-inline-size: 100%;
          block-size: auto;
          max-block-size: 92dvh;
          margin: auto 0 0;
        }

        dialog::backdrop {
          backdrop-filter: blur(4px);
        }

        .panel {
          block-size: auto;
          max-block-size: 92dvh;
          border-radius: var(--ui-radius-xl, 24px) var(--ui-radius-xl, 24px) 0 0;
          animation: ui-dialog-sheet-in var(--ui-duration-slow, 320ms) var(--ui-ease-spring, ease);
        }

        .drag-handle {
          display: block;
          inline-size: 2.75rem;
          block-size: 0.3rem;
          margin: var(--ui-space-2, 8px) auto 0;
          border-radius: var(--ui-radius-full, 9999px);
          background: var(--ui-color-border-strong, rgb(32 29 26 / 0.14));
          flex: none;
        }

        header {
          position: sticky;
          inset-block-start: 0;
          z-index: 1;
          padding-block: var(--ui-space-3, 12px);
          background: var(--ui-color-surface, #fff);
          touch-action: none;
        }

        .body {
          flex: 1 1 auto;
          padding: var(--ui-space-4, 16px);
          padding-block-end: calc(var(--ui-space-4, 16px) + env(safe-area-inset-bottom, 0px));
        }

        footer {
          padding-block-end: calc(var(--ui-space-4, 16px) + env(safe-area-inset-bottom, 0px));
          flex-wrap: wrap;
        }
      }
    `,
  ];

  private readonly uid = nextId('ui-dialog');
  private dialogEl?: HTMLDialogElement;
  private hasFooter = false;
  private dragStart: number | null = null;
  private dragY = 0;

  /** Controls visibility. Reflects to the `open` attribute. */
  @property({ type: Boolean, reflect: true }) open = false;
  /** Dialog title, used for aria-labelledby. */
  @property() heading = '';
  /** Fallback accessible name when no heading is given. */
  @property() ariaLabel = '';
  @property({ reflect: true }) size: DialogSize = 'md';
  /** Allows Escape/backdrop dismissal. */
  @property({ type: Boolean }) dismissible = true;
  /** Hides the header close button. */
  @property({ type: Boolean, attribute: 'hide-close' }) hideClose = false;

  override firstUpdated(): void {
    this.dialogEl = this.shadowRoot?.querySelector('dialog') ?? undefined;
    this.dialogEl?.addEventListener('close', this.handleNativeClose);
    this.dialogEl?.addEventListener('cancel', this.handleCancel);
    this.syncOpenState();
  }

  override updated(changed: PropertyValues<this>): void {
    if (changed.has('open')) this.syncOpenState();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.dialogEl?.removeEventListener('close', this.handleNativeClose);
    this.dialogEl?.removeEventListener('cancel', this.handleCancel);
  }

  override render() {
    return html`
      <dialog
        part="dialog"
        aria-labelledby=${this.heading ? `${this.uid}-title` : undefined}
        aria-label=${!this.heading && this.ariaLabel ? this.ariaLabel : undefined}
        @click=${this.handleDialogClick}
      >
        <div class="panel" part="panel">
          <div
            class="drag-handle"
            part="drag-handle"
            aria-hidden="true"
            @pointerdown=${this.handleDragStart}
          ></div>
          <header part="header" @pointerdown=${this.handleDragStart}>
            <h2 class="title" part="title" id=${`${this.uid}-title`}>
              <slot name="title">${this.heading}</slot>
            </h2>
            <span class="actions" part="header-actions"><slot name="header-actions"></slot></span>
            ${this.hideClose
              ? null
              : html`<button
                  class="close"
                  part="close-button"
                  type="button"
                  aria-label=${this.t('dialog.close')}
                  @click=${this.requestClose}
                >
                  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                    <path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  </svg>
                </button>`}
          </header>
          <div class="body" part="body"><slot></slot></div>
          <footer part="footer" ?hidden=${!this.hasFooter}>
            <slot name="footer" @slotchange=${this.handleFooterSlot}></slot>
          </footer>
        </div>
      </dialog>
    `;
  }

  private handleFooterSlot = (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    this.hasFooter = slot.assignedNodes({ flatten: true }).length > 0;
    this.requestUpdate();
  };

  private syncOpenState() {
    const dialog = this.dialogEl;
    if (!dialog) return;
    if (this.open && !dialog.open) {
      dialog.showModal();
      emit(this, 'ui-open', {});
    } else if (!this.open && dialog.open) {
      dialog.close();
    }
  }

  private handleNativeClose = () => {
    this.open = false;
    emit(this, 'ui-close', {});
  };

  private handleCancel = (event: Event) => {
    if (!this.dismissible) {
      event.preventDefault();
      return;
    }
    this.open = false;
  };

  private handleDialogClick = (event: MouseEvent) => {
    if (event.target === this.dialogEl && this.dismissible) {
      this.requestClose();
    }
  };

  /** Closes the dialog if it is open. */
  requestClose() {
    if (this.dialogEl?.open) {
      this.dialogEl.close();
    } else {
      this.open = false;
    }
  }

  /** Opens the dialog if it is closed. */
  show() {
    this.open = true;
  }

  private handleDragStart = (event: PointerEvent) => {
    if (!window.matchMedia('(max-width: 640px)').matches) return;
    const target = event.target as HTMLElement;
    if (target.closest('.close, .actions, button, a, input, select, textarea')) return;
    const panel = this.shadowRoot?.querySelector<HTMLElement>('.panel');
    if (!panel) return;
    this.dragStart = event.clientY;
    this.dragY = 0;
    panel.style.animation = 'none';
    panel.style.transition = 'none';
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    document.addEventListener('pointermove', this.handleDragMove);
    document.addEventListener('pointerup', this.handleDragEnd, { once: true });
    document.addEventListener('pointercancel', this.handleDragEnd, { once: true });
  };

  private handleDragMove = (event: PointerEvent) => {
    if (this.dragStart === null) return;
    const panel = this.shadowRoot?.querySelector<HTMLElement>('.panel');
    if (!panel) return;
    this.dragY = Math.max(0, event.clientY - this.dragStart);
    panel.style.transform = `translateY(${this.dragY}px)`;
  };

  private handleDragEnd = () => {
    document.removeEventListener('pointermove', this.handleDragMove);
    this.dragStart = null;
    if (this.dragY > 96) {
      this.dragY = 0;
      this.requestClose();
      return;
    }
    const panel = this.shadowRoot?.querySelector<HTMLElement>('.panel');
    if (!panel) return;
    panel.style.transition =
      'transform var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease)';
    panel.style.transform = 'translateY(0)';
    panel.addEventListener(
      'transitionend',
      () => {
        panel.style.transition = '';
        panel.style.transform = '';
        panel.style.animation = '';
      },
      { once: true },
    );
    this.dragY = 0;
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-dialog': UiDialog;
  }
}
