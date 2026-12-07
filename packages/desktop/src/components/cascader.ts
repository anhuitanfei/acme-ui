import { css, html, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, chevronDown, sharedStyles } from '../internal/base.js';

export interface CascaderOption {
  value: string;
  label: string;
  disabled?: boolean;
  children?: CascaderOption[];
}

@customElement('d-cascader')
export class DCascader extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
        min-width: 200px;
      }
      .label {
        display: block;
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
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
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
      :host([disabled]) .trigger {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      .value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .placeholder {
        color: var(--ui-color-text-subtle);
      }
      .chevron {
        display: inline-flex;
        flex: none;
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
        display: flex;
        min-width: 100%;
        max-width: 520px;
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
      .column {
        width: 176px;
        max-height: 252px;
        overflow: auto;
        padding-right: 4px;
        border-right: 1px solid var(--ui-color-border-subtle);
      }
      .column:last-child {
        border-right: 0;
      }
      .option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 13px;
        text-align: left;
        color: var(--ui-color-text);
      }
      .option:hover:not(:disabled),
      .option:focus-visible {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        outline: none;
      }
      .option[aria-selected='true'] {
        color: var(--ui-color-primary);
        background: color-mix(in srgb, var(--ui-color-primary) 8%, transparent);
        font-weight: 500;
      }
      .option:disabled {
        opacity: 0.4;
      }
      .option .arrow {
        color: var(--ui-color-text-subtle);
      }
      .option .check {
        width: 14px;
        height: 14px;
        color: var(--ui-color-primary);
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `,
  ];

  @property() label = '';
  @property() placeholder = 'Select a path…';
  @property({ attribute: false }) options: CascaderOption[] = [];
  @property({ attribute: false }) value: string[] = [];
  @property() separator = ' / ';
  @property({ type: Boolean, reflect: true }) disabled = false;

  @state() private open = false;
  @state() private active: string[] = [];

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
    this.active = [...this.value];
    document.addEventListener('pointerdown', this.onDocumentPointer);
    requestAnimationFrame(() => {
      const index = this.active.length ? this.active.length - 1 : 0;
      this.renderRoot.querySelector<HTMLElement>(`.column[data-col="${index}"] .option[aria-selected="true"], .column[data-col="${index}"] .option`)?.focus();
    });
  }

  private close() {
    if (!this.open) return;
    this.open = false;
    document.removeEventListener('pointerdown', this.onDocumentPointer);
    this.renderRoot.querySelector<HTMLElement>('.trigger')?.focus();
  }

  private choose(option: CascaderOption, column: number) {
    if (option.disabled) return;
    this.active = [...this.active.slice(0, column), option.value];
    if (option.children?.length) {
      requestAnimationFrame(() => {
        this.renderRoot.querySelector<HTMLElement>(`.column[data-col="${column + 1}"] .option`)?.focus();
      });
      return;
    }
    this.value = [...this.active];
    this.open = false;
    document.removeEventListener('pointerdown', this.onDocumentPointer);
    this.emit('d-change', { value: this.value, options: this.resolve(this.value) });
    this.renderRoot.querySelector<HTMLElement>('.trigger')?.focus();
  }

  private resolve(path: string[]): CascaderOption[] {
    const found: CascaderOption[] = [];
    let options = this.options;
    path.forEach((value) => {
      const option = options.find((item) => item.value === value);
      if (!option) return;
      found.push(option);
      options = option.children ?? [];
    });
    return found;
  }

  private onColumnKey(event: KeyboardEvent, column: number, options: CascaderOption[]) {
    const buttons = Array.from(this.renderRoot.querySelectorAll<HTMLElement>(`.column[data-col="${column}"] .option`));
    const index = buttons.indexOf(event.target as HTMLElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.max(0, Math.min(buttons.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)));
      buttons[next]?.focus();
    } else if (event.key === 'ArrowRight') {
      const option = options[index];
      if (option?.children?.length) {
        event.preventDefault();
        this.active = [...this.active.slice(0, column), option.value];
        requestAnimationFrame(() => {
          this.renderRoot.querySelector<HTMLElement>(`.column[data-col="${column + 1}"] .option`)?.focus();
        });
      }
    } else if (event.key === 'ArrowLeft' && column > 0) {
      event.preventDefault();
      requestAnimationFrame(() => {
        this.renderRoot.querySelector<HTMLElement>(`.column[data-col="${column - 1}"] .option[aria-selected="true"]`)?.focus();
      });
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const option = options[index];
      if (option) this.choose(option, column);
    } else if (event.key === 'Escape') {
      this.close();
    }
  }

  override render() {
    const selected = this.resolve(this.value);
    const columns: CascaderOption[][] = [this.options];
    this.active.forEach((value, depth) => {
      const option = columns[depth]?.find((item) => item.value === value);
      if (option?.children?.length) columns.push(option.children);
    });
    return html`
      ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      <button
        class="trigger"
        type="button"
        part="trigger"
        aria-haspopup="tree"
        aria-expanded=${this.open ? 'true' : 'false'}
        ?disabled=${this.disabled}
        @click=${() => (this.open ? this.close() : this.openPanel())}
      >
        <span class="value ${selected.length ? '' : 'placeholder'}">
          ${selected.length ? selected.map((option) => option.label).join(this.separator) : this.placeholder}
        </span>
        <span class="chevron">${unsafeSVG(chevronDown(12))}</span>
      </button>
      ${this.open
        ? html`<div class="panel" role="tree" part="panel">
            ${columns.map(
              (options, column) => html`<div class="column" data-col=${column} role="group">
                ${options.map(
                  (option) => html`<button
                    class="option"
                    type="button"
                    role="treeitem"
                    aria-selected=${this.active[column] === option.value ? 'true' : 'false'}
                    aria-expanded=${option.children?.length ? (this.active[column] === option.value ? 'true' : 'false') : nothing}
                    ?disabled=${option.disabled}
                    @click=${() => this.choose(option, column)}
                    @keydown=${(event: KeyboardEvent) => this.onColumnKey(event, column, options)}
                  >
                    <span>${option.label}</span>
                    ${option.children?.length
                      ? html`<span class="arrow">›</span>`
                      : this.active[column] === option.value
                        ? html`<span class="check">✓</span>`
                        : nothing}
                  </button>`,
                )}
              </div>`,
            )}
          </div>`
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-cascader': DCascader;
  }
}
