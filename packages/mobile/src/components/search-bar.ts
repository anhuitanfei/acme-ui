import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-search-bar')
export class MSearchBar extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 44px;
      }
      .field {
        display: flex;
        align-items: center;
        gap: 6px;
        flex: 1;
        height: 36px;
        padding: 0 8px;
        border-radius: 10px;
        background: var(--ui-color-fill-3);
      }
      .field:focus-within {
        box-shadow: 0 0 0 3px var(--ui-color-focus-ring);
      }
      .icon {
        display: inline-flex;
        color: var(--ui-color-label-2);
      }
      input {
        flex: 1;
        min-width: 0;
        height: 34px;
        border: 0;
        background: transparent;
        outline: none;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input::placeholder {
        color: var(--ui-color-label-3);
      }
      .clear {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: var(--ui-color-fill-3);
        color: var(--ui-color-label-2);
      }
      .clear::after {
        content: '';
        position: absolute;
        inset: -3px;
      }
      .cancel {
        flex: none;
        min-height: 44px;
        padding: 0 2px;
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-primary);
      }
    `,
  ];

  @property() value = '';
  @property() placeholder = 'Search';
  @property({ attribute: 'cancel-label' }) cancelLabel = '';
  @property({ type: Boolean, attribute: 'show-cancel' }) showCancel = false;

  private onInput = (event: Event) => {
    this.value = (event.target as HTMLInputElement).value;
    this.emit('m-search', { value: this.value });
  };

  private clear = () => {
    this.value = '';
    this.emit('m-search', { value: '' });
    this.renderRoot.querySelector('input')?.focus();
  };

  private cancel = () => {
    this.emit('m-cancel', {});
  };

  override render() {
    return html`<div class="row">
      <div class="field">
        <span class="icon" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m16 16 4 4"></path>
          </svg>
        </span>
        <input
          type="search"
          .value=${this.value}
          placeholder=${this.placeholder}
          aria-label=${this.placeholder}
          @input=${this.onInput}
        />
        ${this.value
          ? html`<button class="clear" type="button" aria-label="Clear search" @click=${this.clear}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
                <path d="M6 6l12 12M18 6 6 18"></path>
              </svg>
            </button>`
          : ''}
      </div>
      ${this.showCancel
        ? html`<button class="cancel" type="button" @click=${this.cancel}>${this.cancelLabel || 'Cancel'}</button>`
        : ''}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-search-bar': MSearchBar;
  }
}
