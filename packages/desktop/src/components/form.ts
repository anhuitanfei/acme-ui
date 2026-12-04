import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-form')
export class DForm extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      form {
        display: grid;
        gap: var(--form-gap, var(--ui-space-5));
        margin: 0;
      }
      :host([layout='horizontal']) form {
        gap: var(--ui-space-4);
      }
      ::slotted(d-form-item) {
        min-width: 0;
      }
    `,
  ];

  @property({ reflect: true }) layout: 'vertical' | 'horizontal' = 'vertical';
  @property({ type: Number, attribute: 'label-width' }) labelWidth = 120;
  @property({ type: Number }) gap = 20;

  override render() {
    return html`<form part="form" style=${`--form-gap:${this.gap}px`} @submit=${(event: Event) => event.preventDefault()}>
      <slot></slot>
    </form>`;
  }
}

@customElement('d-form-item')
export class DFormItem extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }
      .item {
        display: grid;
        gap: 6px;
        min-width: 0;
      }
      .item.horizontal {
        grid-template-columns: var(--label-width, 120px) minmax(0, 1fr);
        align-items: start;
        column-gap: var(--ui-space-4);
      }
      .label {
        display: flex;
        align-items: baseline;
        gap: 4px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .item.horizontal .label {
        justify-content: flex-end;
        padding-top: 7px;
        text-align: right;
      }
      .required {
        color: var(--ui-color-danger);
      }
      .control {
        min-width: 0;
      }
      .help {
        margin-top: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        color: var(--ui-color-text-subtle);
      }
      .help.error {
        color: var(--ui-color-danger);
      }
      .help.error::before {
        content: '! ';
        font-weight: 700;
      }
    `,
  ];

  @property() label = '';
  @property() hint = '';
  @property() error = '';
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ reflect: true }) layout: 'vertical' | 'horizontal' = 'vertical';
  @property({ type: Number, attribute: 'label-width' }) labelWidth = 120;

  override render() {
    return html`<div
      class=${`item ${this.layout === 'horizontal' ? 'horizontal' : ''}`}
      style=${`--label-width:${this.labelWidth}px`}
    >
      ${this.label
        ? html`<span class="label" part="label">
            ${this.label}
            ${this.required ? html`<span class="required" aria-hidden="true">*</span>` : nothing}
          </span>`
        : nothing}
      <div class="control" part="control">
        <slot></slot>
        ${this.error
          ? html`<div class="help error" role="alert">${this.error}</div>`
          : this.hint
            ? html`<div class="help">${this.hint}</div>`
            : nothing}
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-form': DForm;
    'd-form-item': DFormItem;
  }
}
