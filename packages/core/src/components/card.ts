import { html, css } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';

export type CardVariant = 'outlined' | 'elevated' | 'flat';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

/**
 * `<ui-card>` — surface container with header/body/footer slots.
 * Uses a container query so the header stacks its actions when narrow.
 *
 * @slot header - Card header content
 * @slot - Card body
 * @slot footer - Card footer content
 */
@customElement('ui-card')
export class UiCard extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }

      .card {
        background: var(--ui-color-surface, #fff);
        border: 1px solid var(--ui-color-border-subtle, #e2e8f0);
        border-radius: var(--ui-radius-lg, 16px);
        overflow: hidden;
        color: var(--ui-color-text, #0f172a);
        line-height: var(--ui-leading-normal, 1.6);
        transition:
          box-shadow var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease),
          border-color var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      :host([variant='elevated']) .card {
        border-color: transparent;
        box-shadow: var(--ui-shadow-3, 0 4px 6px rgb(15 23 42 / 0.1));
      }

      :host([variant='flat']) .card {
        border-color: transparent;
        background: var(--ui-color-surface-muted, #f8fafc);
      }

      header,
      .body,
      footer {
        padding: var(--ui-space-5, 20px);
      }

      header[hidden],
      footer[hidden] {
        display: none;
      }

      :host([padding='none']) header,
      :host([padding='none']) .body,
      :host([padding='none']) footer {
        padding: 0;
      }

      :host([padding='sm']) header,
      :host([padding='sm']) .body,
      :host([padding='sm']) footer {
        padding: var(--ui-space-3, 12px);
      }

      :host([padding='lg']) header,
      :host([padding='lg']) .body,
      :host([padding='lg']) footer {
        padding: var(--ui-space-6, 24px);
      }

      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-3, 12px);
        border-block-end: 1px solid var(--ui-color-border-subtle, #e2e8f0);
        font-weight: var(--ui-font-weight-semibold, 600);
      }

      .body {
        display: block;
      }

      footer {
        border-block-start: 1px solid var(--ui-color-border-subtle, #e2e8f0);
        background: var(--ui-color-surface-muted, #f8fafc);
      }

      .header-actions {
        display: inline-flex;
        align-items: center;
        gap: var(--ui-space-2, 8px);
        flex: none;
      }

      @container (max-width: 420px) {
        header {
          flex-wrap: wrap;
        }

        .header-actions {
          inline-size: 100%;
        }
      }
    `,
  ];

  @property({ reflect: true }) variant: CardVariant = 'outlined';
  @property({ reflect: true }) padding: CardPadding = 'md';

  private hasHeader = false;
  private hasFooter = false;

  private handleHeaderSlot = (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    this.hasHeader = slot.assignedNodes({ flatten: true }).length > 0;
    this.requestUpdate();
  };

  private handleFooterSlot = (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    this.hasFooter = slot.assignedNodes({ flatten: true }).length > 0;
    this.requestUpdate();
  };

  override render() {
    return html`
      <div class="card" part="card">
        <header part="header" ?hidden=${!this.hasHeader}>
          <slot name="header" @slotchange=${this.handleHeaderSlot}></slot>
          <span class="header-actions" part="header-actions"><slot name="header-actions"></slot></span>
        </header>
        <div class="body" part="body"><slot></slot></div>
        <footer part="footer" ?hidden=${!this.hasFooter}>
          <slot name="footer" @slotchange=${this.handleFooterSlot}></slot>
        </footer>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-card': UiCard;
  }
}
