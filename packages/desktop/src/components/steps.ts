import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface StepItem {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

@customElement('d-steps')
export class DSteps extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      ol {
        display: flex;
        align-items: flex-start;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      :host([orientation='vertical']) ol {
        flex-direction: column;
        gap: 0;
      }
      li {
        display: flex;
        flex: 1;
        min-width: 0;
        gap: 10px;
        position: relative;
      }
      :host([orientation='vertical']) li {
        flex: none;
        width: 100%;
        min-height: 68px;
      }
      .button {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        width: 100%;
        min-width: 0;
        padding: 2px 4px;
        border-radius: var(--ui-radius-sm);
        text-align: left;
        color: var(--ui-color-text-muted);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .button:disabled {
        cursor: default;
      }
      .dot {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        flex: none;
        border-radius: 50%;
        border: 1px solid var(--ui-color-border-strong);
        background: var(--ui-color-surface);
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-text-muted);
        transition:
          background-color var(--ui-duration-hover) var(--ui-ease-standard),
          border-color var(--ui-duration-hover) var(--ui-ease-standard),
          color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .line {
        position: absolute;
        left: 12px;
        top: 26px;
        bottom: 8px;
        width: 1px;
        background: var(--ui-color-border);
        display: none;
      }
      :host([orientation='vertical']) .line {
        display: block;
      }
      li:last-child .line {
        display: none;
      }
      .connector {
        flex: 1;
        height: 1px;
        margin: 12px 8px 0;
        background: var(--ui-color-border);
        min-width: 16px;
      }
      :host([orientation='vertical']) .connector {
        display: none;
      }
      li[data-state='done'] .dot {
        background: var(--ui-color-primary);
        border-color: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      li[data-state='current'] .dot {
        border-color: var(--ui-color-primary);
        color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px var(--ui-color-focus-ring);
      }
      li[data-state='current'] .button {
        color: var(--ui-color-text);
      }
      li[data-state='done'] .button {
        color: var(--ui-color-text);
      }
      li[data-disabled='true'] .dot,
      li[data-disabled='true'] .label {
        opacity: 0.45;
      }
      .body {
        min-width: 0;
        padding-top: 1px;
      }
      .label {
        display: block;
        font-size: 13px;
        line-height: 18px;
        font-weight: 500;
        color: inherit;
      }
      .description {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-subtle);
      }
      svg {
        width: 13px;
        height: 13px;
      }
    `,
  ];

  @property({ attribute: false }) items: StepItem[] = [];
  @property({ type: Number }) current = 0;
  @property({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';
  @property({ type: Boolean, reflect: true }) clickable = false;

  private select(index: number, item: StepItem) {
    if (!this.clickable || item.disabled || index === this.current) return;
    this.current = index;
    this.emit('d-change', { index, id: item.id });
  }

  private onKey(event: KeyboardEvent, index: number) {
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    const back = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
    if (!forward && !back && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    let next = index;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = this.items.length - 1;
    else next = (index + (forward ? 1 : -1) + this.items.length) % this.items.length;
    const buttons = this.renderRoot.querySelectorAll<HTMLButtonElement>('.button');
    buttons[next]?.focus();
    const item = this.items[next];
    if (this.clickable && item && !item.disabled) this.select(next, item);
  }

  override render() {
    return html`
      <ol part="list">
        ${this.items.map((item, index) => {
          const state = index < this.current ? 'done' : index === this.current ? 'current' : 'upcoming';
          return html`<li data-state=${state} data-disabled=${item.disabled ? 'true' : 'false'}>
            <span class="line" aria-hidden="true"></span>
            <button
              class="button"
              type="button"
              ?disabled=${!this.clickable || item.disabled}
              aria-current=${index === this.current ? 'step' : nothing}
              @click=${() => this.select(index, item)}
              @keydown=${(event: KeyboardEvent) => this.onKey(event, index)}
            >
              <span class="dot" aria-hidden="true">
                ${state === 'done'
                  ? html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"></path></svg>`
                  : index + 1}
              </span>
              <span class="body">
                <span class="label">${item.label}</span>
                ${item.description ? html`<span class="description">${item.description}</span>` : nothing}
              </span>
            </button>
            ${index < this.items.length - 1 ? html`<span class="connector" aria-hidden="true"></span>` : nothing}
          </li>`;
        })}
      </ol>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-steps': DSteps;
  }
}
