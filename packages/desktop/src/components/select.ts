import { css, html } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, checkMark, chevronDown, sharedStyles } from '../internal/base.js';

export interface SelectOption {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
}

@customElement('d-select')
export class DSelect extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
        position: relative;
        min-width: 160px;
        max-width: 100%;
      }
      .label {
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .trigger {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-2);
        width: 100%;
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border-radius: var(--ui-radius-control);
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface);
        font-size: 13px;
        text-align: left;
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .trigger:hover {
        border-color: var(--ui-color-border-strong);
      }
      .trigger[aria-expanded='true'],
      .trigger:focus-visible {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      .trigger:focus-visible {
        outline: none;
      }
      .value {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .placeholder {
        color: var(--ui-color-text-subtle);
      }
      .chevron {
        display: inline-flex;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .trigger[aria-expanded='true'] .chevron {
        transform: rotate(180deg);
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 6px);
        left: 0;
        width: 100%;
        padding: var(--ui-space-1);
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        max-height: 264px;
        overflow: auto;
        transform-origin: top center;
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.99);
        }
      }
      .group {
        padding: 8px 8px 4px;
        font-size: 10px;
        line-height: 1;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        font-weight: 500;
        color: var(--ui-color-text-subtle);
      }
      .option {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 13px;
        text-align: left;
      }
      .option[data-active='true'] {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .option[aria-selected='true'] {
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .option:disabled {
        opacity: 0.4;
      }
      .option .check {
        display: inline-flex;
        width: 14px;
        height: 14px;
        opacity: 0;
      }
      .option[aria-selected='true'] .check {
        opacity: 1;
      }
      .option .check svg {
        width: 14px;
        height: 14px;
      }
    `,
  ];

  @property() label = '';
  @property() placeholder = 'Select…';
  @property({ attribute: false }) options: SelectOption[] = [];
  @property() value = '';
  @property({ type: Boolean, reflect: true }) disabled = false;

  @state() private open = false;
  @state() private activeIndex = -1;

  private onDocumentPointer = (event: PointerEvent) => {
    if (!event.composedPath().includes(this)) this.close();
  };

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onDocumentPointer);
  }

  private get selected(): SelectOption | undefined {
    return this.options.find((option) => option.value === this.value);
  }

  private openPanel = () => {
    if (this.disabled) return;
    this.open = true;
    this.activeIndex = Math.max(
      0,
      this.options.findIndex((option) => option.value === this.value),
    );
    document.addEventListener('pointerdown', this.onDocumentPointer);
    requestAnimationFrame(() => {
      this.renderRoot.querySelector<HTMLElement>(`[data-index="${this.activeIndex}"]`)?.focus();
    });
  };

  private close = () => {
    if (!this.open) return;
    this.open = false;
    document.removeEventListener('pointerdown', this.onDocumentPointer);
    this.renderRoot.querySelector<HTMLElement>('.trigger')?.focus();
  };

  private choose = (option: SelectOption) => {
    if (option.disabled) return;
    this.value = option.value;
    this.emit('d-change', { value: option.value, option });
    this.close();
  };

  private move(delta: number) {
    const count = this.options.length;
    if (!count) return;
    let next = this.activeIndex;
    for (let step = 0; step < count; step += 1) {
      next = (next + delta + count) % count;
      if (!this.options[next]?.disabled) break;
    }
    this.activeIndex = next;
    this.renderRoot.querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus();
  }

  private onTriggerKey = (event: KeyboardEvent) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      this.openPanel();
    }
  };

  private onListKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.move(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.activeIndex = 0;
    } else if (event.key === 'End') {
      event.preventDefault();
      this.activeIndex = this.options.length - 1;
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const option = this.options[this.activeIndex];
      if (option) this.choose(option);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  };

  override render() {
    let lastGroup: string | undefined;
    return html`
      ${this.label ? html`<div class="label">${this.label}</div>` : ''}
      <button
        class="trigger"
        type="button"
        part="trigger"
        aria-haspopup="listbox"
        aria-expanded=${this.open ? 'true' : 'false'}
        ?disabled=${this.disabled}
        @click=${() => (this.open ? this.close() : this.openPanel())}
        @keydown=${this.onTriggerKey}
      >
        <span class="value ${this.selected ? '' : 'placeholder'}">
          ${this.selected?.label ?? this.placeholder}
        </span>
        <span class="chevron">${unsafeSVG(chevronDown(12))}</span>
      </button>
      ${this.open
        ? html`<div class="panel" role="listbox" part="panel" @keydown=${this.onListKey}>
            ${this.options.map((option, index) => {
              const showGroup = option.group && option.group !== lastGroup;
              lastGroup = option.group;
              return html`${showGroup ? html`<div class="group">${option.group}</div>` : ''}
                <button
                  class="option"
                  type="button"
                  role="option"
                  data-index=${index}
                  data-active=${this.activeIndex === index ? 'true' : 'false'}
                  aria-selected=${option.value === this.value ? 'true' : 'false'}
                  ?disabled=${option.disabled}
                  @click=${() => this.choose(option)}
                  @pointerenter=${() => (this.activeIndex = index)}
                >
                  <span class="check">${unsafeSVG(checkMark)}</span>
                  <span>${option.label}</span>
                </button>`;
            })}
          </div>`
        : ''}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-select': DSelect;
  }
}
