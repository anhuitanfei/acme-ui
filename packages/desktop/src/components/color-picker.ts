import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

const DEFAULT_PRESETS = [
  '#5b4bdc',
  '#7367f0',
  '#8f55ea',
  '#ee3d88',
  '#cf470f',
  '#f7bc1f',
  '#0d8672',
  '#0b669e',
];

@customElement('d-color-picker')
export class DColorPicker extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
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
      .trigger {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        font-size: 13px;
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
      .swatch {
        width: 18px;
        height: 18px;
        flex: none;
        border-radius: 5px;
        border: 1px solid color-mix(in srgb, var(--ui-color-text) 14%, transparent);
        background: var(--picked, var(--ui-color-primary));
      }
      .hex {
        font-family: var(--ui-font-mono);
        font-size: 12px;
        color: var(--ui-color-text-muted);
        text-transform: uppercase;
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 6px);
        left: 0;
        width: 216px;
        padding: 10px;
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
      .grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }
      .preset {
        position: relative;
        height: 30px;
        border-radius: 7px;
        border: 1px solid color-mix(in srgb, var(--ui-color-text) 10%, transparent);
        transition: transform var(--ui-duration-hover) var(--ui-ease-spring);
      }
      .preset:hover {
        transform: translateY(-1px) scale(1.04);
      }
      .preset:active {
        transform: scale(0.96);
      }
      .preset[aria-selected='true']::after {
        content: '✓';
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ui-color-primary-on);
        font-size: 13px;
        text-shadow: 0 1px 3px rgb(0 0 0 / 0.4);
      }
      .custom {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      .custom input[type='color'] {
        width: 26px;
        height: 26px;
        padding: 0;
        border: 1px solid var(--ui-color-border);
        border-radius: 6px;
        background: transparent;
        cursor: pointer;
      }
      .custom input[type='text'] {
        flex: 1;
        min-width: 0;
        height: 26px;
        padding: 0 7px;
        border: 1px solid var(--ui-color-border);
        border-radius: 6px;
        background: var(--ui-color-surface);
        font-family: var(--ui-font-mono);
        font-size: 11px;
        outline: none;
      }
      .custom input[type='text']:focus {
        border-color: var(--ui-color-primary);
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `,
  ];

  @property() label = '';
  @property() value = '#5b4bdc';
  @property({ attribute: false }) presets: string[] = DEFAULT_PRESETS;
  @property({ type: Boolean, reflect: true }) disabled = false;

  @state() private open = false;
  @state() private draft = '';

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
    this.draft = this.value;
    document.addEventListener('pointerdown', this.onDocumentPointer);
  }

  private close() {
    if (!this.open) return;
    this.open = false;
    document.removeEventListener('pointerdown', this.onDocumentPointer);
    this.renderRoot.querySelector<HTMLElement>('.trigger')?.focus();
  }

  private pick(value: string) {
    this.value = value;
    this.draft = value;
    this.emit('d-change', { value });
  }

  private onHex = (event: Event) => {
    const input = event.target as HTMLInputElement;
    this.draft = input.value;
    if (/^#[0-9a-f]{6}$/i.test(input.value)) this.pick(input.value);
  };

  override render() {
    return html`
      ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      <button
        class="trigger"
        type="button"
        part="trigger"
        aria-haspopup="dialog"
        aria-expanded=${this.open ? 'true' : 'false'}
        ?disabled=${this.disabled}
        style=${`--picked:${this.value}`}
        @click=${() => (this.open ? this.close() : this.openPanel())}
      >
        <span class="swatch"></span>
        <span class="hex">${this.value}</span>
      </button>
      ${this.open
        ? html`<div class="panel" role="dialog" aria-label="Choose color" part="panel">
            <div class="grid">
              ${this.presets.map(
                (color) => html`<button
                  class="preset"
                  type="button"
                  aria-label=${color}
                  aria-selected=${this.value.toLowerCase() === color.toLowerCase() ? 'true' : 'false'}
                  style=${`background:${color}`}
                  @click=${() => this.pick(color)}
                ></button>`,
              )}
            </div>
            <div class="custom">
              <input type="color" aria-label="Custom color" .value=${this.value} @input=${(event: Event) => this.pick((event.target as HTMLInputElement).value)} />
              <input type="text" aria-label="Hex value" .value=${this.draft} maxlength="7" @input=${this.onHex} />
            </div>
          </div>`
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-color-picker': DColorPicker;
  }
}
