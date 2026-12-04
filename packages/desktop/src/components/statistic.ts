import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-statistic')
export class DStatistic extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .label {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-muted);
      }
      .value {
        display: flex;
        align-items: baseline;
        gap: 4px;
        margin-top: 6px;
        font-size: var(--ui-text-3xl);
        line-height: 38px;
        font-weight: 600;
        letter-spacing: var(--ui-tracking-title);
        color: var(--ui-color-text);
        font-variant-numeric: tabular-nums;
      }
      .prefix,
      .suffix {
        font-size: var(--ui-text-body-dense);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .trend {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        margin-top: 8px;
        font-size: 12px;
        line-height: 16px;
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-text-subtle);
      }
      .trend svg {
        flex: none;
      }
      .trend.up {
        color: var(--ui-color-success);
      }
      .trend.down {
        color: var(--ui-color-danger);
      }
      .trend-copy {
        color: var(--ui-color-text-subtle);
      }
    `,
  ];

  @property() label = '';
  @property() value: string | number = '';
  @property() prefix = '';
  @property() suffix = '';
  @property({ reflect: true }) trend: 'up' | 'down' | 'flat' = 'flat';
  @property({ attribute: 'trend-value' }) trendValue = '';
  @property({ type: Number }) precision = 0;

  private formatted(): string {
    const numeric = typeof this.value === 'number' ? this.value : Number(this.value);
    if (typeof this.value === 'number' || (this.value !== '' && Number.isFinite(numeric))) {
      return numeric.toLocaleString('en-US', {
        minimumFractionDigits: this.precision,
        maximumFractionDigits: this.precision,
      });
    }
    return String(this.value);
  }

  override render() {
    return html`
      <div part="statistic">
        <div class="label">${this.label}</div>
        <div class="value">
          ${this.prefix ? html`<span class="prefix">${this.prefix}</span>` : nothing}
          <span>${this.formatted()}</span>
          ${this.suffix ? html`<span class="suffix">${this.suffix}</span>` : nothing}
        </div>
        ${this.trendValue
          ? html`<div class=${`trend ${this.trend}`}>
              ${this.trend === 'up'
                ? html`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg>`
                : this.trend === 'down'
                  ? html`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"></path></svg>`
                  : html`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg>`}
              <span>${this.trendValue}</span>
              <span class="trend-copy">vs. last period</span>
            </div>`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-statistic': DStatistic;
  }
}
