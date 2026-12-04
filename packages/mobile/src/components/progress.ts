import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-progress')
export class MProgress extends MobileElement {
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
        margin-bottom: 8px;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: var(--ui-color-label-2);
      }
      .value {
        color: var(--ui-color-label);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }
      .track {
        height: 8px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-label) 8%, transparent);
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
        background: var(--ui-color-system-red);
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
        stroke: color-mix(in srgb, var(--ui-color-label) 9%, transparent);
      }
      .ring-bar {
        stroke: var(--ui-color-primary);
        stroke-linecap: round;
      }
      .accent .ring-bar {
        stroke: url(#m-progress-ring);
      }
      .success .ring-bar {
        stroke: var(--ui-color-success);
      }
      .warning .ring-bar {
        stroke: var(--ui-color-warning);
      }
      .danger .ring-bar {
        stroke: var(--ui-color-system-red);
      }
      .ring-label {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .copy strong {
        display: block;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        font-weight: 500;
      }
      .copy span {
        display: block;
        margin-top: 2px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
    `,
  ];

  @property({ type: Number }) value = 0;
  @property({ type: Number }) max = 100;
  @property({ reflect: true }) variant: 'line' | 'ring' = 'line';
  @property({ reflect: true }) tone: 'accent' | 'success' | 'warning' | 'danger' = 'accent';
  @property() label = '';
  @property({ type: Boolean, reflect: true, attribute: 'show-value' }) showValue = false;
  @property({ type: Number }) size = 64;

  private get percent(): number {
    return this.max > 0 ? Math.min(100, Math.max(0, (this.value / this.max) * 100)) : 0;
  }

  override render() {
    const percent = this.percent;
    if (this.variant === 'ring') {
      const radius = 24;
      const circumference = 2 * Math.PI * radius;
      return html`
        <div class=${`ring ${this.tone}`} part="progress">
          <div class="ring-wrap" style=${`width:${this.size}px;height:${this.size}px`}>
            <svg width=${this.size} height=${this.size} viewBox="0 0 60 60" role="progressbar" aria-valuemin="0" aria-valuemax=${this.max} aria-valuenow=${this.value}>
              <defs>
                <linearGradient id="m-progress-ring" x1="8" y1="8" x2="52" y2="52" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="var(--ui-palette-indigo-500)"></stop>
                  <stop offset="52%" stop-color="var(--ui-palette-violet-500)"></stop>
                  <stop offset="100%" stop-color="var(--ui-palette-pink-500)"></stop>
                </linearGradient>
              </defs>
              <circle class="ring-track" cx="30" cy="30" r=${radius} fill="none" stroke-width="5"></circle>
              <circle class="ring-bar" cx="30" cy="30" r=${radius} fill="none" stroke-width="5" stroke-dasharray=${circumference} stroke-dashoffset=${circumference - (percent / 100) * circumference}></circle>
            </svg>
            ${this.showValue ? html`<span class="ring-label">${Math.round(percent)}%</span>` : ''}
          </div>
          ${this.label ? html`<div class="copy"><strong>${this.label}</strong><span>${Math.round(percent)}%</span></div>` : ''}
        </div>
      `;
    }
    return html`
      <div class=${this.tone} part="progress">
        ${this.label || this.showValue
          ? html`<div class="head"><span>${this.label}</span>${this.showValue ? html`<span class="value">${Math.round(percent)}%</span>` : ''}</div>`
          : ''}
        <div class="track" role="progressbar" aria-valuemin="0" aria-valuemax=${this.max} aria-valuenow=${this.value} aria-label=${this.label || 'Progress'}>
          <div class="bar" style=${`width:${percent}%`}></div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-progress': MProgress;
  }
}
