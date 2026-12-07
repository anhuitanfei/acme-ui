import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export type AutoOption = string | { value: string; label?: string };

@customElement('d-autocomplete')
export class DAutoComplete extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: block;
        min-width: 0;
      }
      .label {
        display: block;
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .field {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:hover {
        border-color: var(--ui-color-border-strong);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([disabled]) .field {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      input {
        flex: 1;
        min-width: 0;
        height: 100%;
        border: 0;
        padding: 0;
        background: transparent;
        font-size: 13px;
        outline: none;
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input::placeholder {
        color: var(--ui-color-text-subtle);
      }
      .icon {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 6px);
        left: 0;
        right: 0;
        max-height: 248px;
        overflow: auto;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        transform-origin: top center;
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.99);
        }
      }
      .option {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 13px;
        text-align: left;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .option[data-active='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 9%, transparent);
        color: var(--ui-color-primary);
      }
      .option mark {
        background: transparent;
        color: var(--ui-color-primary);
        font-weight: 600;
      }
      .empty {
        padding: 10px;
        font-size: 12px;
        color: var(--ui-color-text-subtle);
        text-align: center;
      }
      .hint {
        margin-top: 6px;
        font-size: var(--ui-text-caption);
        color: var(--ui-color-text-subtle);
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `,
  ];

  @property() label = '';
  @property() placeholder = 'Type to search…';
  @property() value = '';
  @property({ attribute: false }) options: AutoOption[] = [];
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() hint = '';
  @property({ type: Boolean, attribute: 'allow-free' }) allowFree = true;

  @state() private open = false;
  @state() private activeIndex = 0;
  @state() private query = '';

  private get normalized(): Array<{ value: string; label: string }> {
    return this.options.map((option) =>
      typeof option === 'string' ? { value: option, label: option } : { value: option.value, label: option.label ?? option.value },
    );
  }

  private get filtered(): Array<{ value: string; label: string }> {
    const needle = this.query.trim().toLowerCase();
    if (!needle) return this.normalized;
    return this.normalized.filter((option) => option.label.toLowerCase().includes(needle) || option.value.toLowerCase().includes(needle));
  }

  private onDocumentPointer = (event: PointerEvent) => {
    if (!event.composedPath().includes(this)) this.close();
  };

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onDocumentPointer);
  }

  private openPanel() {
    if (this.disabled) return;
    this.open = true;
    document.addEventListener('pointerdown', this.onDocumentPointer);
  }

  private close() {
    if (!this.open) return;
    this.open = false;
    document.removeEventListener('pointerdown', this.onDocumentPointer);
  }

  private pick(option: { value: string; label: string }) {
    this.value = option.value;
    this.query = '';
    this.open = false;
    this.emit('d-input', { value: this.value });
    this.emit('d-change', { value: this.value });
    this.renderRoot.querySelector('input')?.focus();
  }

  private onInput = (event: Event) => {
    const input = event.target as HTMLInputElement;
    this.query = input.value;
    this.value = input.value;
    this.activeIndex = 0;
    this.openPanel();
    this.emit('d-input', { value: this.value });
  };

  private move(delta: number) {
    const count = this.filtered.length;
    if (!count) return;
    this.activeIndex = (this.activeIndex + delta + count) % count;
  }

  private onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!this.open) this.openPanel();
      else this.move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.move(-1);
    } else if (event.key === 'Enter') {
      if (this.open && this.filtered[this.activeIndex]) {
        event.preventDefault();
        this.pick(this.filtered[this.activeIndex]);
      } else if (this.allowFree && this.value) {
        this.emit('d-change', { value: this.value });
        this.close();
      }
    } else if (event.key === 'Escape') {
      this.close();
    }
  };

  private highlight(label: string) {
    const needle = this.query.trim();
    if (!needle) return label;
    const index = label.toLowerCase().indexOf(needle.toLowerCase());
    if (index < 0) return label;
    return html`${label.slice(0, index)}<mark>${label.slice(index, index + needle.length)}</mark>${label.slice(index + needle.length)}`;
  }

  override render() {
    const items = this.filtered;
    return html`
      ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      <div class="field" part="field">
        <span class="icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle><path d="m16.5 16.5 4 4"></path>
          </svg>
        </span>
        <input
          part="input"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded=${this.open ? 'true' : 'false'}
          aria-controls="d-autocomplete-list"
          aria-activedescendant=${this.open && items[this.activeIndex] ? `d-ac-${this.activeIndex}` : nothing}
          .value=${this.query || this.value}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          @input=${this.onInput}
          @focus=${() => this.openPanel()}
          @keydown=${this.onKey}
        />
      </div>
      ${this.open
        ? html`<div class="panel" role="listbox" id="d-autocomplete-list" part="panel">
            ${items.length
              ? items.map(
                  (option, index) => html`<button
                    class="option"
                    id=${`d-ac-${index}`}
                    type="button"
                    role="option"
                    data-active=${index === this.activeIndex ? 'true' : 'false'}
                    aria-selected=${option.value === this.value ? 'true' : 'false'}
                    @pointerenter=${() => (this.activeIndex = index)}
                    @click=${() => this.pick(option)}
                  >${this.highlight(option.label)}</button>`,
                )
              : html`<div class="empty">No matches</div>`}
          </div>`
        : nothing}
      ${this.hint ? html`<div class="hint">${this.hint}</div>` : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-autocomplete': DAutoComplete;
  }
}
