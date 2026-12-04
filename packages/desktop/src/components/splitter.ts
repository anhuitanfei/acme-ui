import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-splitter')
export class DSplitter extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        height: var(--d-splitter-height, 320px);
      }
      .split {
        display: grid;
        height: 100%;
        min-height: 0;
        min-width: 0;
      }
      .split.horizontal {
        grid-template-columns: minmax(0, var(--split)) 7px minmax(0, 1fr);
        grid-template-rows: 100%;
      }
      .split.vertical {
        grid-template-columns: 100%;
        grid-template-rows: minmax(0, var(--split)) 7px minmax(0, 1fr);
      }
      .pane {
        min-width: 0;
        min-height: 0;
        overflow: auto;
      }
      .pane ::slotted(*) {
        height: 100%;
      }
      .handle {
        position: relative;
        display: grid;
        place-items: center;
        border: 0;
        background: transparent;
        touch-action: none;
        user-select: none;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .handle::before {
        content: '';
        position: absolute;
        background: var(--ui-color-separator-opaque);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .split.horizontal .handle {
        cursor: col-resize;
      }
      .split.horizontal .handle::before {
        width: 1px;
        height: 100%;
      }
      .split.vertical .handle {
        cursor: row-resize;
      }
      .split.vertical .handle::before {
        height: 1px;
        width: 100%;
      }
      .handle:hover::before,
      .handle[data-active]::before,
      .handle:focus-visible::before {
        background: var(--ui-color-primary);
      }
      .split.horizontal .handle:hover::before,
      .split.horizontal .handle[data-active]::before,
      .split.horizontal .handle:focus-visible::before {
        width: 3px;
      }
      .split.vertical .handle:hover::before,
      .split.vertical .handle[data-active]::before,
      .split.vertical .handle:focus-visible::before {
        height: 3px;
      }
      .grip {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 4px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-subtle);
        box-shadow: var(--ui-shadow-sm);
      }
      .split.horizontal .grip {
        flex-direction: column;
      }
      .grip i {
        display: block;
        width: 2px;
        height: 2px;
        border-radius: 50%;
        background: currentColor;
      }
      .grip span {
        display: flex;
        gap: 2px;
      }
      .split.horizontal .grip span {
        flex-direction: column;
      }
      .handle[data-active] .grip {
        border-color: var(--ui-color-primary);
        color: var(--ui-color-primary);
      }
    `,
  ];

  @property({ type: String, reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';
  @property({ type: Number }) value = 50;
  @property({ type: Number }) min = 15;
  @property({ type: Number }) max = 85;
  @property({ type: Boolean, reflect: true }) disabled = false;

  private dragging = false;
  private ratio = 50;

  private clamp(next: number): number {
    return Math.min(this.max, Math.max(this.min, next));
  }

  private apply(next: number, emit = true): void {
    const value = this.clamp(next);
    if (value === this.ratio) return;
    this.ratio = value;
    this.value = value;
    this.renderRoot.querySelector<HTMLElement>('.split')?.style.setProperty('--split', `${value}%`);
    this.renderRoot
      .querySelector<HTMLElement>('.handle')
      ?.setAttribute('aria-valuenow', String(Math.round(value)));
    if (emit) this.emit('d-change', { value: Math.round(value) });
  }

  private onPointerMove = (event: PointerEvent): void => {
    if (!this.dragging) return;
    const root = this.renderRoot.querySelector<HTMLElement>('.split');
    if (!root) return;
    const box = root.getBoundingClientRect();
    const percent =
      this.orientation === 'horizontal'
        ? ((event.clientX - box.left) / box.width) * 100
        : ((event.clientY - box.top) / box.height) * 100;
    this.apply(percent);
  };

  private stopDrag = (): void => {
    if (!this.dragging) return;
    this.dragging = false;
    this.renderRoot.querySelector('.handle')?.removeAttribute('data-active');
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.stopDrag);
    window.removeEventListener('pointercancel', this.stopDrag);
    this.emit('d-change', { value: Math.round(this.ratio) });
  };

  private startDrag = (event: PointerEvent): void => {
    if (this.disabled || event.button !== 0) return;
    event.preventDefault();
    this.dragging = true;
    this.renderRoot.querySelector('.handle')?.setAttribute('data-active', '');
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.stopDrag);
    window.addEventListener('pointercancel', this.stopDrag);
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.ratio = this.clamp(this.value);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopDrag();
  }

  private onKey = (event: KeyboardEvent): void => {
    if (this.disabled) return;
    const back = this.orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
    const forward = this.orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
    if (event.key !== back && event.key !== forward && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    const step = event.shiftKey ? 10 : 2;
    if (event.key === 'Home') this.apply(this.min);
    else if (event.key === 'End') this.apply(this.max);
    else this.apply(this.ratio + (event.key === forward ? step : -step));
  };

  override render() {
    return html`
      <div
        class="split ${this.orientation}"
        style="--split:${this.clamp(this.value)}%"
      >
        <div class="pane"><slot name="start"></slot></div>
        <div
          class="handle"
          role="separator"
          tabindex=${this.disabled ? -1 : 0}
          aria-orientation=${this.orientation}
          aria-label="Resize panels"
          aria-valuemin=${this.min}
          aria-valuemax=${this.max}
          aria-valuenow=${Math.round(this.ratio)}
          @pointerdown=${this.startDrag}
          @keydown=${this.onKey}
        >
          <span class="grip" aria-hidden="true">
            <span><i></i><i></i></span>
            <span><i></i><i></i></span>
          </span>
        </div>
        <div class="pane"><slot name="end"></slot></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-splitter': DSplitter;
  }
}
