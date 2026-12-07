import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-search-field')
export class DSearchField extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
        width: 260px;
      }
      .field {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border-radius: var(--ui-radius-control);
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface);
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      .icon {
        display: inline-flex;
        color: var(--ui-color-text-subtle);
      }
      input {
        flex: 1;
        min-width: 0;
        border: 0;
        background: transparent;
        outline: none;
        font-size: 13px;
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input::placeholder {
        color: var(--ui-color-text-subtle);
      }
      kbd {
        display: inline-flex;
        align-items: center;
        height: 18px;
        padding: 0 5px;
        border-radius: 5px;
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface-muted);
        font-family: var(--ui-font-sans);
        font-size: 10px;
        color: var(--ui-color-text-subtle);
        letter-spacing: 0.02em;
      }
      .clear {
        display: inline-flex;
        width: 16px;
        height: 16px;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        color: var(--ui-color-text-subtle);
      }
      .clear:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
      }
    `,
  ];

  @property() value = '';
  @property() placeholder = 'Search';
  @property() shortcut = '';

  private onInput = (event: Event) => {
    this.value = (event.target as HTMLInputElement).value;
    this.emit('d-search', { value: this.value });
  };

  private clear = () => {
    this.value = '';
    this.emit('d-search', { value: '' });
    this.renderRoot.querySelector('input')?.focus();
  };

  override render() {
    return html`
      <div class="field" part="field">
        <span class="icon" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m16 16 4 4"></path>
          </svg>
        </span>
        <input
          type="search"
          part="input"
          .value=${this.value}
          placeholder=${this.placeholder}
          aria-label=${this.placeholder}
          @input=${this.onInput}
        />
        ${this.value
          ? html`<button class="clear" type="button" aria-label="Clear search" @click=${this.clear}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M6 6l12 12M18 6 6 18"></path>
              </svg>
            </button>`
          : this.shortcut
            ? html`<kbd>${this.shortcut}</kbd>`
            : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-search-field': DSearchField;
  }
}
