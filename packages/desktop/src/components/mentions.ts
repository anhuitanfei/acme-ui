import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface MentionOption {
  value: string;
  label: string;
  description?: string;
}

let instances = 0;

@customElement('d-mentions')
export class DMentions extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: block;
        min-width: 0;
      }
      .label {
        display: flex;
        justify-content: space-between;
        gap: var(--ui-space-2);
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .count {
        font-weight: 400;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .field {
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
      textarea {
        display: block;
        width: 100%;
        min-height: 64px;
        max-height: 160px;
        padding: 8px 10px;
        border: 0;
        border-radius: inherit;
        background: transparent;
        font-size: 13px;
        line-height: 1.55;
        resize: vertical;
        outline: none;
      }
      textarea:focus-visible {
        outline: none;
        box-shadow: none;
      }
      textarea::placeholder {
        color: var(--ui-color-text-subtle);
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 4px);
        left: 0;
        width: 232px;
        max-height: 220px;
        overflow: auto;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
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
        padding: 5px 7px;
        border-radius: 6px;
        text-align: left;
      }
      .option[data-active='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 9%, transparent);
      }
      .avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        flex: none;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-primary) 12%, var(--ui-color-surface));
        color: var(--ui-color-primary);
        font-size: 10px;
        font-weight: 600;
      }
      .copy {
        min-width: 0;
      }
      .copy strong {
        display: block;
        font-size: 12px;
        font-weight: 500;
      }
      .copy span {
        display: block;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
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
  @property() placeholder = 'Write a comment… use @ to mention';
  @property() value = '';
  @property({ attribute: false }) options: MentionOption[] = [];
  @property({ type: Number }) rows = 3;
  @property({ type: Number, attribute: 'max-length' }) maxLength = 0;
  @property({ type: Boolean, reflect: true }) disabled = false;

  @state() private open = false;
  @state() private query = '';
  @state() private start = -1;
  @state() private activeIndex = 0;
  private readonly listId = `d-mentions-list-${++instances}`;

  private get filtered(): MentionOption[] {
    const needle = this.query.toLowerCase();
    return this.options.filter((option) => !needle || option.label.toLowerCase().includes(needle) || option.value.toLowerCase().includes(needle));
  }

  private onInput = (event: Event) => {
    const input = event.target as HTMLTextAreaElement;
    this.value = input.value;
    const caret = input.selectionStart ?? input.value.length;
    const before = input.value.slice(0, caret);
    const match = /@([\p{L}\p{N}._-]*)$/u.exec(before);
    if (match) {
      this.open = true;
      this.start = caret - match[0].length;
      this.query = match[1];
      this.activeIndex = 0;
    } else {
      this.open = false;
    }
    this.emit('d-input', { value: this.value });
  };

  private choose(option: MentionOption) {
    if (this.start < 0) return;
    const before = this.value.slice(0, this.start);
    const after = this.value.slice(this.start + 1 + this.query.length);
    const inserted = `@${option.label} `;
    this.value = `${before}${inserted}${after}`;
    this.open = false;
    this.start = -1;
    const carets = before.length + inserted.length;
    requestAnimationFrame(() => {
      const textarea = this.renderRoot.querySelector('textarea');
      if (!textarea) return;
      textarea.focus();
      textarea.setSelectionRange(carets, carets);
    });
    this.emit('d-change', { value: this.value, mention: option });
  }

  private onKey = (event: KeyboardEvent) => {
    if (!this.open) return;
    const items = this.filtered;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex = (this.activeIndex + 1) % Math.max(1, items.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex = (this.activeIndex - 1 + items.length) % Math.max(1, items.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const option = items[this.activeIndex];
      if (option) this.choose(option);
    } else if (event.key === 'Escape') {
      this.open = false;
    }
  };

  override render() {
    const items = this.filtered;
    return html`
      ${this.label || this.maxLength
        ? html`<span class="label">
            <span>${this.label}</span>
            ${this.maxLength ? html`<span class="count">${this.value.length}/${this.maxLength}</span>` : nothing}
          </span>`
        : nothing}
      <div class="field" part="field">
        <textarea
          part="input"
          rows=${this.rows}
          .value=${this.value}
          placeholder=${this.placeholder}
          maxlength=${this.maxLength || nothing}
          ?disabled=${this.disabled}
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-controls=${this.open ? this.listId : nothing}
          @input=${this.onInput}
          @keydown=${this.onKey}
        ></textarea>
      </div>
      ${this.open
        ? html`<div class="panel" id=${this.listId} role="listbox" part="panel">
            ${items.length
              ? items.map(
                  (option, index) => html`<button
                    class="option"
                    type="button"
                    role="option"
                    aria-selected=${index === this.activeIndex ? 'true' : 'false'}
                    data-active=${index === this.activeIndex ? 'true' : 'false'}
                    @pointerenter=${() => (this.activeIndex = index)}
                    @click=${() => this.choose(option)}
                  >
                    <span class="avatar">${option.label.slice(0, 1).toUpperCase()}</span>
                    <span class="copy"><strong>${option.label}</strong><span>${option.description ?? option.value}</span></span>
                  </button>`,
                )
              : html`<div class="option">No matches</div>`}
          </div>`
        : nothing}
      <div class="hint">Type @ to mention a teammate</div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-mentions': DMentions;
  }
}
