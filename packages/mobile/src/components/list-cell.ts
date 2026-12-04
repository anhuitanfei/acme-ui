import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, cx, sharedStyles } from '../internal/base.js';

@customElement('m-list-cell')
export class MListCell extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .cell {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: var(--ui-layout-mobile-cell);
        padding: 0 16px;
        background: var(--ui-color-grouped-surface);
        text-align: left;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .cell.has-subtitle {
        min-height: var(--ui-layout-mobile-cell-large);
        padding-top: 8px;
        padding-bottom: 8px;
      }
      :host([large]) .cell {
        min-height: var(--ui-layout-mobile-cell-large);
      }
      :host([interactive]) .cell {
        cursor: pointer;
      }
      :host([interactive]) .cell:active,
      :host([pressed]) .cell {
        background: color-mix(in srgb, var(--ui-color-label) 6%, var(--ui-color-grouped-surface));
      }
      .cell::after {
        content: '';
        position: absolute;
        left: 16px;
        right: 0;
        bottom: 0;
        height: 1px;
        background: var(--ui-color-separator);
      }
      .cell.has-icon::after {
        left: 64px;
      }
      :host([last]) .cell::after,
      :host(:last-child) .cell::after {
        display: none;
      }
      .icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 29px;
        height: 29px;
        flex: none;
        border-radius: 7px;
        background: color-mix(in srgb, var(--ui-color-primary) 12%, transparent);
        color: var(--ui-color-primary);
      }
      .icon.tone-violet {
        background: var(--ui-color-accent-violet-soft);
        color: var(--ui-color-accent-violet);
      }
      .icon.tone-mint {
        background: var(--ui-color-accent-mint-soft);
        color: var(--ui-color-accent-mint);
      }
      .icon.tone-orange {
        background: var(--ui-color-accent-orange-soft);
        color: var(--ui-color-accent-orange);
      }
      .icon.tone-sky {
        background: var(--ui-color-accent-sky-soft);
        color: var(--ui-color-accent-sky);
      }
      .icon.tone-lemon {
        background: var(--ui-color-accent-lemon-soft);
        color: var(--ui-color-accent-lemon);
      }
      .icon.tone-pink {
        background: var(--ui-color-accent-pink-soft);
        color: var(--ui-color-accent-pink);
      }
      .icon.tone-lavender {
        background: var(--ui-color-accent-lavender-soft);
        color: var(--ui-color-accent-lavender);
      }
      .icon.media {
        width: auto;
        height: auto;
        background: none;
        border-radius: 0;
        color: inherit;
      }
      .icon[hidden] {
        display: none;
      }
      .text {
        flex: 1;
        min-width: 0;
      }
      .title {
        display: block;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .subtitle {
        display: block;
        margin-top: 1px;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: var(--ui-color-label-2);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value {
        flex: none;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label-2);
      }
      .chevron {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-label-3);
      }
      .trailing {
        display: inline-flex;
        flex: none;
      }
      .trailing:empty {
        display: none;
      }
    `,
  ];

  @property() title = '';
  @property() subtitle = '';
  @property() value = '';
  @property({ type: Boolean, reflect: true }) interactive = false;
  @property({ type: Boolean, reflect: true }) chevron = false;
  @property({ type: Boolean, reflect: true }) large = false;
  @property({ type: Boolean, reflect: true }) last = false;
  @property({ reflect: true, attribute: 'icon-tone' }) iconTone:
    | 'primary'
    | 'violet'
    | 'mint'
    | 'orange'
    | 'sky'
    | 'lemon'
    | 'pink'
    | 'lavender' = 'primary';
  @state() private hasIcon = false;
  @state() private iconMedia = false;

  private onIconSlotChange = (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    const nodes = slot.assignedElements({ flatten: true });
    this.hasIcon = nodes.length > 0;
    this.iconMedia = nodes.some((node) => node.tagName === 'M-AVATAR' || node.tagName === 'IMG');
  };

  private select = () => {
    this.emit('m-select', { title: this.title });
  };

  private onKey = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.select();
    }
  };

  override render() {
    return html`<div
      class=${cx('cell', this.subtitle && 'has-subtitle', this.hasIcon && 'has-icon')}
      part="cell"
      role=${this.interactive ? 'button' : nothing}
      tabindex=${this.interactive ? '0' : nothing}
      @click=${this.interactive ? this.select : nothing}
      @keydown=${this.interactive ? this.onKey : nothing}
    >
      <span class=${cx('icon', this.iconTone !== 'primary' && `tone-${this.iconTone}`, this.iconMedia && 'media')} ?hidden=${!this.hasIcon}>
        <slot name="icon" @slotchange=${this.onIconSlotChange}></slot>
      </span>
      <span class="text">
        <span class="title">${this.title}</span>
        ${this.subtitle ? html`<span class="subtitle">${this.subtitle}</span>` : nothing}
      </span>
      ${this.value ? html`<span class="value">${this.value}</span>` : nothing}
      <span class="trailing"><slot name="trailing"></slot></span>
      ${this.chevron
        ? html`<span class="chevron" aria-hidden="true">
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="m1 1 6 5.5L1 12"></path>
            </svg>
          </span>`
        : nothing}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-list-cell': MListCell;
  }
}
