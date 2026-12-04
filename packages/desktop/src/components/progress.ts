import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export type ProgressTone = 'accent' | 'success' | 'warning' | 'danger';

@customElement('d-progress')
export class DProgress extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
        margin-bottom: 6px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-muted);
      }
      .value {
        color: var(--ui-color-text);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }
      .track {
        position: relative;
        height: 6px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        overflow: hidden;
      }
      .bar {
        height: 100%;
        border-radius: inherit;
        background: var(--ui-color-primary);
        transition: width var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .accent .bar {
        background: var(--ui-color-gradient-brand);
      }
      .success .bar {
        background: var(--ui-color-success);
      }
      .warning .bar {
        background: var(--ui-color-warning);
      }
      .danger .bar {
        background: var(--ui-color-danger);
      }
      .indeterminate .bar {
        width: 36% !important;
        animation: slide 1.4s var(--ui-ease-standard) infinite;
      }
      @keyframes slide {
        from {
          transform: translateX(-110%);
        }
        to {
          transform: translateX(310%);
        }
      }
      .ring {
        display: flex;
        align-items: center;
        gap: var(--ui-space-4);
      }
      .ring-wrap {
        position: relative;
        display: inline-flex;
        flex: none;
      }
      .ring-wrap svg {
        transform: rotate(-90deg);
      }
      .ring-track {
        stroke: color-mix(in srgb, var(--ui-color-text) 8%, transparent);
      }
      .ring-bar {
        stroke: var(--ui-color-primary);
        stroke-linecap: round;
        transition: stroke-dashoffset var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .accent .ring-bar {
        stroke: url(#d-progress-ring);
      }
      .success .ring-bar {
        stroke: var(--ui-color-success);
      }
      .warning .ring-bar {
        stroke: var(--ui-color-warning);
      }
      .danger .ring-bar {
        stroke: var(--ui-color-danger);
      }
      .ring-label {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .ring-copy {
        min-width: 0;
      }
      .ring-copy strong {
        display: block;
        font-size: 13px;
        font-weight: 500;
      }
      .ring-copy span {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        color: var(--ui-color-text-subtle);
      }
      @media (prefers-reduced-motion: reduce) {
        .indeterminate .bar {
          animation: none;
          transform: none;
        }
      }
    `,
  ];

  @property({ type: Number }) value = 0;
  @property({ type: Number }) max = 100;
  @property({ reflect: true }) variant: 'line' | 'ring' = 'line';
  @property({ reflect: true }) tone: ProgressTone = 'accent';
  @property() label = '';
  @property({ type: Boolean, reflect: true, attribute: 'show-value' }) showValue = false;
  @property({ type: Boolean, reflect: true }) indeterminate = false;
  @property({ type: Number }) size = 56;

  private get percent(): number {
    if (this.max <= 0) return 0;
    return Math.min(100, Math.max(0, (this.value / this.max) * 100));
  }

  override render() {
    const percent = this.percent;
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    if (this.variant === 'ring') {
      return html`
        <div class=${`ring ${this.tone}`} part="progress">
          <div class="ring-wrap" style=${`width:${this.size}px;height:${this.size}px`}>
            <svg width=${this.size} height=${this.size} viewBox="0 0 48 48" role="progressbar" aria-valuemin="0" aria-valuemax=${this.max} aria-valuenow=${this.indeterminate ? undefined : this.value}>
              <defs>
                <linearGradient id="d-progress-ring" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="var(--ui-palette-indigo-500)"></stop>
                  <stop offset="52%" stop-color="var(--ui-palette-violet-500)"></stop>
                  <stop offset="100%" stop-color="var(--ui-palette-pink-500)"></stop>
                </linearGradient>
              </defs>
              <circle class="ring-track" cx="24" cy="24" r=${radius} fill="none" stroke-width="4"></circle>
              <circle
                class="ring-bar"
                cx="24"
                cy="24"
                r=${radius}
                fill="none"
                stroke-width="4"
                stroke-dasharray=${circumference}
                stroke-dashoffset=${this.indeterminate ? circumference * 0.66 : offset}
              ></circle>
            </svg>
            ${this.showValue ? html`<span class="ring-label">${Math.round(percent)}%</span>` : ''}
          </div>
          ${this.label
            ? html`<div class="ring-copy"><strong>${this.label}</strong><span>${Math.round(percent)}% ${this.tone === 'danger' ? 'at risk' : 'complete'}</span></div>`
            : ''}
        </div>
      `;
    }

    return html`
      <div class=${`${this.tone} ${this.indeterminate ? 'indeterminate' : ''}`} part="progress">
        ${this.label || this.showValue
          ? html`<div class="head">
              <span>${this.label}</span>
              ${this.showValue && !this.indeterminate ? html`<span class="value">${Math.round(percent)}%</span>` : ''}
            </div>`
          : ''}
        <div
          class="track"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax=${this.max}
          aria-valuenow=${this.indeterminate ? undefined : this.value}
          aria-label=${this.label || 'Progress'}
        >
          <div class="bar" style=${`width:${this.indeterminate ? 36 : percent}%`}></div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-progress': DProgress;
  }
}
