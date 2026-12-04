import { html, css, nothing, type PropertyValues } from 'lit';
import { UiElement } from '../internal/ui-element.js';
import { customElement, property, state } from 'lit/decorators.js';
import { sharedStyles } from '../internal/styles.js';
import { emit, nextId } from '../internal/utils.js';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export type SelectSize = 'sm' | 'md' | 'lg';
export interface SelectChangeDetail {
  value: string;
  option: SelectOption | undefined;
}

/**
 * `<ui-select>` — single-select combobox.
 * On phone-width viewports (<=640px) the popup becomes a bottom sheet with a backdrop.
 *
 * @fires ui-change - `{ value, option }`
 */
@customElement('ui-select')
export class UiSelect extends UiElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        position: relative;
      }

      .label {
        display: block;
        margin-block-end: var(--ui-space-1, 4px);
        font-size: var(--ui-text-sm, 0.875rem);
        font-weight: var(--ui-font-weight-medium, 500);
        color: var(--ui-color-text, #0f172a);
      }

      .required {
        color: var(--ui-color-danger, #dc2626);
      }

      .trigger {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-2, 8px);
        inline-size: 100%;
        min-block-size: 2.5rem;
        padding: 0 var(--ui-space-3, 12px);
        background: var(--ui-color-surface, #fff);
        border: 1px solid var(--ui-color-border-strong, #cbd5e1);
        border-radius: var(--ui-radius-md, 12px);
        color: var(--ui-color-text, #0f172a);
        font: inherit;
        font-size: var(--ui-text-md, 1rem);
        text-align: start;
        cursor: pointer;
        box-shadow: 0 0 0 0 var(--ui-color-focus-ring, rgb(37 99 235 / 0.45));
        transition:
          border-color var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease),
          box-shadow var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      :host([size='sm']) .trigger {
        min-block-size: 2rem;
        font-size: var(--ui-text-sm, 0.875rem);
        border-radius: var(--ui-radius-sm, 8px);
      }

      :host([size='lg']) .trigger {
        min-block-size: 3rem;
        border-radius: var(--ui-radius-lg, 16px);
      }

      .trigger:focus-visible {
        outline: 2px solid var(--ui-color-primary, #2563eb);
        outline-offset: 2px;
      }

      .trigger[aria-expanded='true'] {
        border-color: var(--ui-color-primary, #2563eb);
        box-shadow: 0 0 0 4px var(--ui-color-focus-ring, rgb(37 99 235 / 0.45));
      }

      .trigger.invalid {
        border-color: var(--ui-color-danger, #dc2626);
      }

      :host([disabled]) .trigger {
        background: var(--ui-color-surface-muted, #f8fafc);
        border-color: var(--ui-color-border, #e2e8f0);
        color: var(--ui-color-text-subtle, #64748b);
        cursor: not-allowed;
        transition: none;
        box-shadow: none;
      }

      .value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .placeholder {
        color: var(--ui-color-text-subtle, #64748b);
      }

      .chevron {
        flex: none;
        transition: transform var(--ui-duration-fast, 120ms) var(--ui-ease-standard, ease);
      }

      .trigger[aria-expanded='true'] .chevron {
        transform: rotate(180deg);
      }

      .hint {
        margin-block-start: var(--ui-space-1, 4px);
        font-size: var(--ui-text-xs, 0.75rem);
        color: var(--ui-color-text-muted, #475569);
      }

      .hint.error {
        color: var(--ui-color-danger, #dc2626);
      }

      .backdrop {
        display: none;
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-overlay, 1300);
        background: var(--ui-color-overlay, rgb(15 23 42 / 0.5));
        backdrop-filter: blur(4px);
        animation: ui-select-fade var(--ui-duration-base, 200ms) var(--ui-ease-standard, ease);
      }

      .popup {
        position: absolute;
        inset-block-start: calc(100% + 4px);
        inset-inline: 0;
        z-index: var(--ui-z-dropdown, 1000);
        background: var(--ui-color-surface-raised, #fff);
        border: 1px solid var(--ui-color-border-subtle, #e2e8f0);
        border-radius: var(--ui-radius-lg, 16px);
        box-shadow: var(--ui-shadow-lg, 0 10px 15px rgb(15 23 42 / 0.1));
        padding: var(--ui-space-1, 4px);
        transform-origin: top center;
        animation: ui-select-pop var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease);
      }

      .sheet-header {
        display: none;
      }

      .sheet-grabber {
        display: none;
      }

      .listbox {
        margin: 0;
        padding: 0;
        list-style: none;
        max-block-size: 18rem;
        overflow-y: auto;
        overscroll-behavior: contain;
      }

      .listbox:focus {
        outline: none;
      }

      .option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-2, 8px);
        padding: var(--ui-space-2, 8px) var(--ui-space-3, 12px);
        border-radius: var(--ui-radius-sm, 8px);
        font-size: var(--ui-text-sm, 0.875rem);
        color: var(--ui-color-text, #0f172a);
        cursor: pointer;
        min-block-size: 2.25rem;
      }

      .option[data-active='true'] {
        background: var(--ui-color-primary-soft, #eff6ff);
        color: var(--ui-color-primary, #2563eb);
      }

      .option[aria-selected='true'] {
        font-weight: var(--ui-font-weight-semibold, 600);
      }

      .option[aria-disabled='true'] {
        color: var(--ui-color-text-subtle, #64748b);
        cursor: not-allowed;
        opacity: 0.6;
      }

      .check {
        flex: none;
      }

      @keyframes ui-select-fade {
        from {
          opacity: 0;
        }
      }

      @keyframes ui-select-pop {
        from {
          opacity: 0;
          transform: translateY(-6px) scale(0.97);
        }
      }

      .empty {
        padding: var(--ui-space-3, 12px);
        color: var(--ui-color-text-subtle, #857c70);
        font-size: var(--ui-text-sm, 0.875rem);
        text-align: center;
      }

      @keyframes ui-select-sheet-in {
        from {
          transform: translateY(100%);
        }
      }

      @media (max-width: 640px) {
        .backdrop {
          display: block;
        }

        .popup {
          position: fixed;
          inset-block-start: auto;
          inset-block-end: 0;
          inset-inline: 0;
          z-index: calc(var(--ui-z-overlay, 1300) + 1);
          max-block-size: 75dvh;
          border-radius: var(--ui-radius-xl, 24px) var(--ui-radius-xl, 24px) 0 0;
          padding: var(--ui-space-2, 8px) var(--ui-space-2, 8px)
            calc(var(--ui-space-4, 16px) + env(safe-area-inset-bottom, 0px));
          box-shadow: var(--ui-shadow-4, 0 20px 25px rgb(15 23 42 / 0.15));
          animation: ui-select-sheet-in var(--ui-duration-slow, 320ms) var(--ui-ease-spring, ease);
          touch-action: none;
        }

        .sheet-grabber {
          display: block;
          inline-size: 2.5rem;
          block-size: 0.25rem;
          margin: var(--ui-space-1, 4px) auto var(--ui-space-2, 8px);
          border-radius: var(--ui-radius-full, 9999px);
          background: var(--ui-color-border-strong, rgb(32 29 26 / 0.14));
        }

        .sheet-header {
          cursor: grab;
          touch-action: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ui-space-2, 8px);
          padding: var(--ui-space-2, 8px) var(--ui-space-3, 12px);
          border-block-end: 1px solid var(--ui-color-border, #e2e8f0);
          margin-block-end: var(--ui-space-2, 8px);
          font-weight: var(--ui-font-weight-semibold, 600);
        }

        .sheet-title {
          font-size: var(--ui-text-sm, 0.875rem);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .sheet-close {
          border: 0;
          background: var(--ui-color-surface-muted, #f5f2ed);
          color: var(--ui-color-text, #201d1a);
          font: inherit;
          font-size: var(--ui-text-sm, 0.875rem);
          padding: var(--ui-space-1, 4px) var(--ui-space-2, 8px);
          border-radius: var(--ui-radius-full, 9999px);
          cursor: pointer;
        }

        .sheet-close:focus-visible {
          outline: 2px solid var(--ui-color-primary, #2563eb);
          outline-offset: 2px;
        }

        .listbox {
          max-block-size: 60dvh;
        }

        .option {
          min-block-size: 2.75rem;
          padding-inline: var(--ui-space-4, 16px);
          font-size: var(--ui-text-md, 1rem);
        }
      }
    `,
  ];

  private readonly uid = nextId('ui-select');

  @property({ type: Array }) options: SelectOption[] = [];
  @property({ reflect: true }) value = '';
  @property() placeholder = '';
  @property() label = '';
  @property() hint = '';
  @property() error = '';
  @property({ reflect: true }) size: SelectSize = 'md';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) required = false;
  @property() name = '';
  @property() ariaLabel = '';
  @property({ type: Boolean, reflect: true }) open = false;
  @state() private activeIndex = -1;

  private sheetDragStart: number | null = null;
  private sheetDragY = 0;

  private get selected(): SelectOption | undefined {
    return this.options.find((option) => option.value === this.value);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('pointerdown', this.handleDocumentPointerDown, true);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.handleDocumentPointerDown, true);
  }

  override updated(changed: PropertyValues<this>): void {
    if (changed.has('options') || changed.has('value')) {
      this.syncActiveIndex();
    }
    if (changed.has('open')) {
      if (this.open) {
        this.syncActiveIndex();
        queueMicrotask(() => {
          this.shadowRoot?.querySelector<HTMLElement>('.listbox')?.focus({ preventScroll: true });
          this.scrollActiveIntoView();
        });
      }
    }
    if ((changed as Map<PropertyKey, unknown>).has('activeIndex') && this.open) {
      this.scrollActiveIntoView();
    }
  }

  override render() {
    const selected = this.selected;
    const invalid = Boolean(this.error);
    const placeholder = this.placeholder || this.t('select.placeholder');
    return html`
      ${this.label
        ? html`<span class="label" part="label" id=${`${this.uid}-label`}>
            ${this.label}${this.required
              ? html`<span class="required" aria-hidden="true"> *</span>`
              : nothing}
          </span>`
        : nothing}
      <button
        class="trigger ${invalid ? 'invalid' : ''}"
        part="trigger"
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded=${this.open ? 'true' : 'false'}
        aria-controls=${`${this.uid}-listbox`}
        aria-labelledby=${this.label ? `${this.uid}-label` : nothing}
        aria-label=${!this.label && this.ariaLabel ? this.ariaLabel : nothing}
        aria-invalid=${invalid ? 'true' : nothing}
        aria-required=${this.required ? 'true' : nothing}
        aria-describedby=${this.error || this.hint ? `${this.uid}-hint` : nothing}
        ?disabled=${this.disabled}
        @click=${this.toggle}
        @keydown=${this.handleTriggerKeydown}
      >
        <span class="value ${selected ? '' : 'placeholder'}" part="value">
          ${selected ? selected.label : placeholder}
        </span>
        <svg
          class="chevron"
          part="chevron"
          viewBox="0 0 20 20"
          width="16"
          height="16"
          aria-hidden="true"
        >
          <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      ${this.error || this.hint
        ? html`<div
            class="hint ${invalid ? 'error' : ''}"
            part="hint"
            id=${`${this.uid}-hint`}
            aria-live=${invalid ? 'polite' : nothing}
          >
            ${this.error || this.hint}
          </div>`
        : nothing}
      ${this.open
        ? html`
            <div class="backdrop" part="backdrop" @click=${this.handleBackdropClick}></div>
            <div class="popup" part="popup">
              <div
                class="sheet-grabber"
                part="sheet-grabber"
                aria-hidden="true"
                @pointerdown=${this.handleSheetPointerDown}
              ></div>
              <div class="sheet-header" @pointerdown=${this.handleSheetPointerDown}>
                <span class="sheet-title">${this.label || placeholder}</span>
                <button class="sheet-close" type="button" @click=${() => this.closeMenu(true)}>
                  ${this.t('common.close')}
                </button>
              </div>
              <ul
                class="listbox"
                part="listbox"
                role="listbox"
                id=${`${this.uid}-listbox`}
                tabindex="-1"
                aria-labelledby=${this.label ? `${this.uid}-label` : nothing}
                aria-activedescendant=${this.activeIndex >= 0
                  ? `${this.uid}-option-${this.activeIndex}`
                  : nothing}
                @keydown=${this.handleListboxKeydown}
              >
                ${this.options.length === 0
                  ? html`<li class="empty" role="presentation">${this.t('select.empty')}</li>`
                  : this.options.map((option, index) =>
                      this.renderOption(option, index, selected),
                    )}
              </ul>
            </div>
          `
        : nothing}
      ${this.name
        ? html`<input type="hidden" name=${this.name} .value=${this.value} />`
        : nothing}
      <div class="sr-only" aria-live="polite">${selected ? selected.label : ''}</div>
    `;
  }

  private renderOption(option: SelectOption, index: number, selected: SelectOption | undefined) {
    const isSelected = selected?.value === option.value;
    return html`
      <li
        id=${`${this.uid}-option-${index}`}
        class="option"
        part="option"
        role="option"
        aria-selected=${isSelected ? 'true' : 'false'}
        aria-disabled=${option.disabled ? 'true' : nothing}
        data-active=${this.activeIndex === index ? 'true' : 'false'}
        @click=${() => this.selectOption(option)}
        @pointermove=${() => {
          if (!option.disabled && this.activeIndex !== index) this.activeIndex = index;
        }}
      >
        <span>${option.label}</span>
        ${isSelected
          ? html`<svg class="check" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>`
          : nothing}
      </li>
    `;
  }

  private syncActiveIndex() {
    const selectedIndex = this.options.findIndex((option) => option.value === this.value);
    if (selectedIndex >= 0) {
      this.activeIndex = selectedIndex;
      return;
    }
    this.activeIndex = this.options.findIndex((option) => !option.disabled);
  }

  private scrollActiveIntoView() {
    requestAnimationFrame(() => {
      this.shadowRoot
        ?.querySelector<HTMLElement>(`#${this.uid}-option-${this.activeIndex}`)
        ?.scrollIntoView({ block: 'nearest' });
    });
  }

  private toggle() {
    if (this.disabled) return;
    if (this.open) {
      this.closeMenu(true);
    } else {
      this.openMenu();
    }
  }

  private openMenu() {
    if (this.disabled || this.open) return;
    this.open = true;
    this.syncActiveIndex();
  }

  private closeMenu(restoreFocus: boolean) {
    if (!this.open) return;
    this.open = false;
    if (restoreFocus) {
      queueMicrotask(() => this.shadowRoot?.querySelector<HTMLElement>('.trigger')?.focus());
    }
  }

  private selectOption(option: SelectOption) {
    if (option.disabled) return;
    this.value = option.value;
    this.open = false;
    emit(this, 'ui-change', { value: option.value, option } satisfies SelectChangeDetail);
    queueMicrotask(() => this.shadowRoot?.querySelector<HTMLElement>('.trigger')?.focus());
  }

  private handleTriggerKeydown(event: KeyboardEvent) {
    if (this.disabled) return;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.openMenu();
        break;
      case 'Escape':
        this.closeMenu(true);
        break;
      default:
        break;
    }
  }

  private handleListboxKeydown(event: KeyboardEvent) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.moveActive(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.moveActive(-1);
        break;
      case 'Home':
        event.preventDefault();
        this.activeIndex = this.findEnabled(0, 1);
        break;
      case 'End':
        event.preventDefault();
        this.activeIndex = this.findEnabled(this.options.length - 1, -1);
        break;
      case 'Enter':
      case ' ': {
        event.preventDefault();
        const option = this.options[this.activeIndex];
        if (option) this.selectOption(option);
        break;
      }
      case 'Escape':
        event.preventDefault();
        this.closeMenu(true);
        break;
      case 'Tab':
        this.closeMenu(false);
        break;
      default:
        break;
    }
  }

  private moveActive(direction: 1 | -1) {
    if (this.options.length === 0) return;
    const start = this.activeIndex < 0 ? (direction === 1 ? -1 : 0) : this.activeIndex;
    const next = this.findEnabled(start + direction, direction);
    if (next >= 0) this.activeIndex = next;
  }

  private findEnabled(from: number, direction: 1 | -1): number {
    let index = from;
    while (index >= 0 && index < this.options.length) {
      if (!this.options[index]?.disabled) return index;
      index += direction;
    }
    return this.activeIndex;
  }

  private handleDocumentPointerDown = (event: Event) => {
    if (!this.open) return;
    if (!event.composedPath().includes(this)) {
      this.closeMenu(false);
    }
  };

  private handleBackdropClick() {
    this.closeMenu(false);
  }

  private handleSheetPointerDown = (event: PointerEvent) => {
    if (!window.matchMedia('(max-width: 640px)').matches) return;
    const target = event.target as HTMLElement;
    if (target.closest('.sheet-close')) return;
    const popup = this.shadowRoot?.querySelector<HTMLElement>('.popup');
    if (!popup) return;
    this.sheetDragStart = event.clientY;
    this.sheetDragY = 0;
    popup.style.animation = 'none';
    popup.style.transition = 'none';
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    document.addEventListener('pointermove', this.handleSheetPointerMove);
    document.addEventListener('pointerup', this.handleSheetPointerUp, { once: true });
    document.addEventListener('pointercancel', this.handleSheetPointerUp, { once: true });
  };

  private handleSheetPointerMove = (event: PointerEvent) => {
    if (this.sheetDragStart === null) return;
    const popup = this.shadowRoot?.querySelector<HTMLElement>('.popup');
    if (!popup) return;
    this.sheetDragY = Math.max(0, event.clientY - this.sheetDragStart);
    popup.style.transform = `translateY(${this.sheetDragY}px)`;
  };

  private handleSheetPointerUp = () => {
    document.removeEventListener('pointermove', this.handleSheetPointerMove);
    const popup = this.shadowRoot?.querySelector<HTMLElement>('.popup');
    this.sheetDragStart = null;
    if (!popup) return;
    if (this.sheetDragY > 88) {
      this.closeMenu(false);
      return;
    }
    popup.style.transition = 'transform var(--ui-duration-base, 200ms) var(--ui-ease-spring, ease)';
    popup.style.transform = 'translateY(0)';
    popup.addEventListener(
      'transitionend',
      () => {
        popup.style.transition = '';
        popup.style.transform = '';
        popup.style.animation = '';
      },
      { once: true },
    );
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-select': UiSelect;
  }
}
