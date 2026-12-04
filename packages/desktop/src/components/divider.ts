import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-divider')
export class DDivider extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      :host([type='vertical']) {
        display: inline-block;
        align-self: stretch;
        height: 1em;
        vertical-align: middle;
      }
      .line {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        color: var(--ui-color-text-subtle);
        font-size: var(--ui-text-caption-1);
        line-height: var(--ui-leading-caption-1);
        white-space: nowrap;
      }
      .line::before,
      .line::after {
        content: '';
        flex: 1;
        border-top: 1px solid var(--ui-color-separator-opaque);
      }
      .line.dashed::before,
      .line.dashed::after {
        border-top-style: dashed;
      }
      :host([type='vertical']) .line {
        height: 100%;
        gap: 0;
      }
      :host([type='vertical']) .line::before {
        flex: none;
        width: 0;
        height: 100%;
        border-top: 0;
        border-left: 1px solid var(--ui-color-separator-opaque);
      }
      :host([type='vertical']) .line::after {
        display: none;
      }
      :host([type='vertical']) .label {
        display: none;
      }
      .label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 var(--ui-space-1);
      }
      .label:empty {
        display: none;
      }
      :host([data-plain]) .label {
        color: var(--ui-color-text);
      }
      .line.start::before {
        flex: 0 0 5%;
      }
      .line.end::after {
        flex: 0 0 5%;
      }
      :host([inset]) {
        padding-inline: var(--ui-space-4);
      }
    `,
  ];

  @property({ type: String, reflect: true }) type: 'horizontal' | 'vertical' = 'horizontal';
  @property({ type: String, reflect: true }) align: 'center' | 'start' | 'end' = 'center';
  @property({ type: Boolean, reflect: true }) dashed = false;
  @property({ type: Boolean, reflect: true }) inset = false;

  private hasLabel = false;

  override connectedCallback(): void {
    super.connectedCallback();
    this.hasLabel = this.textContent?.trim().length ? true : false;
    if (this.hasLabel) this.setAttribute('data-plain', '');
    else this.removeAttribute('data-plain');
  }

  override render() {
    return html`
      <div class="line ${this.dashed ? 'dashed' : ''} ${this.align}" role="separator" aria-orientation=${this.type}>
        ${this.hasLabel ? html`<span class="label"><slot></slot></span>` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-divider': DDivider;
  }
}
