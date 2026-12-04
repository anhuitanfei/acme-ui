import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface ChartSeries {
  label: string;
  values: number[];
}

type ChartType = 'line' | 'area' | 'bar' | 'pie';

const W = 640;
const H = 260;
const PAD = { top: 16, right: 16, bottom: 28, left: 42 };

const arc = (cx: number, cy: number, r: number, start: number, end: number): string => {
  const p = (angle: number) => [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  const [sx, sy] = p(start);
  const [ex, ey] = p(end);
  const large = end - start > Math.PI ? 1 : 0;
  return `M ${sx} ${sy} A ${r} ${r} 0 ${large} 1 ${ex} ${ey}`;
};

@customElement('d-chart')
export class DChart extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .card {
        padding: var(--ui-space-4);
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
      }
      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
        margin-bottom: var(--ui-space-3);
      }
      .title {
        font-size: 13px;
        line-height: 18px;
        font-weight: 600;
      }
      .subtitle {
        font-size: 11px;
        color: var(--ui-color-text-subtle);
      }
      svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
      }
      .grid-line {
        stroke: var(--ui-color-border-subtle);
        stroke-width: 1;
      }
      .axis-label {
        fill: var(--ui-color-text-subtle);
        font-size: 10px;
        font-family: var(--ui-font-sans);
        font-variant-numeric: tabular-nums;
      }
      .line {
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .line.s0 {
        stroke: var(--ui-color-chart-1);
      }
      .line.s1 {
        stroke: var(--ui-color-chart-2);
      }
      .line.s2 {
        stroke: var(--ui-color-chart-3);
      }
      .line.s3 {
        stroke: var(--ui-color-chart-4);
      }
      .line.s4 {
        stroke: var(--ui-color-chart-5);
      }
      .line.s5 {
        stroke: var(--ui-color-chart-6);
      }
      .area.s0 {
        fill: var(--ui-color-chart-1);
        fill-opacity: 0.14;
      }
      .area.s1 {
        fill: var(--ui-color-chart-2);
        fill-opacity: 0.1;
      }
      .area.s2 {
        fill: var(--ui-color-chart-3);
        fill-opacity: 0.08;
      }
      .area.s3 {
        fill: var(--ui-color-chart-4);
        fill-opacity: 0.07;
      }
      .area.s4 {
        fill: var(--ui-color-chart-5);
        fill-opacity: 0.06;
      }
      .area.s5 {
        fill: var(--ui-color-chart-6);
        fill-opacity: 0.06;
      }
      .dot {
        stroke: var(--ui-color-surface);
        stroke-width: 1.5;
      }
      .dot.s0 {
        fill: var(--ui-color-chart-1);
      }
      .dot.s1 {
        fill: var(--ui-color-chart-2);
      }
      .dot.s2 {
        fill: var(--ui-color-chart-3);
      }
      .dot.s3 {
        fill: var(--ui-color-chart-4);
      }
      .dot.s4 {
        fill: var(--ui-color-chart-5);
      }
      .dot.s5 {
        fill: var(--ui-color-chart-6);
      }
      .bar.s0 {
        fill: var(--ui-color-chart-1);
      }
      .bar.s1 {
        fill: var(--ui-color-chart-2);
      }
      .bar.s2 {
        fill: var(--ui-color-chart-3);
      }
      .bar.s3 {
        fill: var(--ui-color-chart-4);
      }
      .bar.s4 {
        fill: var(--ui-color-chart-5);
      }
      .bar.s5 {
        fill: var(--ui-color-chart-6);
      }
      .slice.s0 {
        fill: var(--ui-color-chart-1);
      }
      .slice.s1 {
        fill: var(--ui-color-chart-2);
      }
      .slice.s2 {
        fill: var(--ui-color-chart-3);
      }
      .slice.s3 {
        fill: var(--ui-color-chart-4);
      }
      .slice.s4 {
        fill: var(--ui-color-chart-5);
      }
      .slice.s5 {
        fill: var(--ui-color-chart-6);
      }
      .donut-hole {
        fill: var(--ui-color-surface);
      }
      .donut-label {
        fill: var(--ui-color-text);
        font-family: var(--ui-font-sans);
        font-size: 18px;
        font-weight: 600;
        text-anchor: middle;
        font-variant-numeric: tabular-nums;
      }
      .donut-sub {
        fill: var(--ui-color-text-subtle);
        font-family: var(--ui-font-sans);
        font-size: 10px;
        text-anchor: middle;
      }
      .plot {
        animation: plot-in var(--ui-duration-slow) var(--ui-ease-standard);
      }
      @keyframes plot-in {
        from {
          opacity: 0;
        }
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        margin-top: var(--ui-space-3);
        padding-top: var(--ui-space-3);
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      .legend-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        color: var(--ui-color-text-muted);
      }
      .swatch {
        width: 8px;
        height: 8px;
        border-radius: 2px;
        background: var(--ui-color-chart-1);
      }
      .legend-item.s1 .swatch {
        background: var(--ui-color-chart-2);
      }
      .legend-item.s2 .swatch {
        background: var(--ui-color-chart-3);
      }
      .legend-item.s3 .swatch {
        background: var(--ui-color-chart-4);
      }
      .legend-item.s4 .swatch {
        background: var(--ui-color-chart-5);
      }
      .legend-item.s5 .swatch {
        background: var(--ui-color-chart-6);
      }
      .empty {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 160px;
        font-size: 12px;
        color: var(--ui-color-text-subtle);
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 11px;
      }
      @media (prefers-reduced-motion: reduce) {
        .plot {
          animation: none;
        }
      }
    `,
  ];

  @property({ reflect: true }) type: ChartType = 'line';
  @property({ attribute: false }) series: ChartSeries[] = [];
  @property({ attribute: false }) categories: string[] = [];
  @property() title = '';
  @property() subtitle = '';
  @property({ type: Boolean, reflect: true, attribute: 'show-legend' }) showLegend = true;
  @property({ type: Boolean, reflect: true, attribute: 'show-grid' }) showGrid = true;

  private niceMax(values: number[]): number {
    const max = Math.max(1, ...values);
    const power = Math.pow(10, Math.floor(Math.log10(max)));
    return Math.ceil(max / power) * power;
  }

  private esc(value: string | number): string {
    const map: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value).replace(/[&<>"']/g, (char) => map[char]);
  }

  private linePath(values: number[], max: number): string {
    const width = W - PAD.left - PAD.right;
    const height = H - PAD.top - PAD.bottom;
    return values
      .map((value, index) => {
        const x = PAD.left + (values.length === 1 ? width / 2 : (index / (values.length - 1)) * width);
        const y = PAD.top + height - (value / max) * height;
        return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join(' ');
  }

  private areaPath(values: number[], max: number): string {
    const width = W - PAD.left - PAD.right;
    const height = H - PAD.top - PAD.bottom;
    const base = PAD.top + height;
    const points = values.map((value, index) => {
      const x = PAD.left + (values.length === 1 ? width / 2 : (index / (values.length - 1)) * width);
      const y = PAD.top + height - (value / max) * height;
      return `${x.toFixed(2)} ${y.toFixed(2)}`;
    });
    return `M ${PAD.left} ${base} L ${points.join(' L ')} L ${PAD.left + width} ${base} Z`;
  }

  private pie(): { slices: Array<{ d: string; index: number }>; total: number } {
    const values = this.series[0]?.values ?? [];
    const total = values.reduce((sum, value) => sum + value, 0);
    if (!total) return { slices: [], total: 0 };
    const cx = W / 2;
    const cy = H / 2;
    const outer = 92;
    const inner = 58;
    let angle = -Math.PI / 2;
    const slices = values.map((value, index) => {
      const sweep = (value / total) * Math.PI * 2;
      const start = angle;
      const end = angle + sweep;
      angle = end;
      const d = [
        arc(cx, cy, outer, start, end),
        `L ${cx + inner * Math.cos(end)} ${cy + inner * Math.sin(end)}`,
        `A ${inner} ${inner} 0 ${sweep > Math.PI ? 1 : 0} 0 ${cx + inner * Math.cos(start)} ${cy + inner * Math.sin(start)}`,
        'Z',
      ].join(' ');
      return { d, index };
    });
    return { slices, total };
  }

  override render() {
    const values = this.series.flatMap((item) => item.values);
    const max = this.niceMax(values);
    const width = W - PAD.left - PAD.right;
    const height = H - PAD.top - PAD.bottom;
    const ticks = [0, 0.25, 0.5, 0.75, 1];

    const grid = this.showGrid
      ? ticks
          .map((tick) => {
            const y = PAD.top + height - tick * height;
            return `<g><line class="grid-line" x1="${PAD.left}" y1="${y}" x2="${W - PAD.right}" y2="${y}"></line><text class="axis-label" x="${PAD.left - 8}" y="${y + 3}" text-anchor="end">${Math.round(max * tick)}</text></g>`;
          })
          .join('')
      : '';

    const xLabels = this.categories
      .map((label, index) => {
        const x = PAD.left + (this.categories.length === 1 ? width / 2 : (index / (this.categories.length - 1)) * width);
        return `<text class="axis-label" x="${x}" y="${H - 6}" text-anchor="middle">${this.esc(label)}</text>`;
      })
      .join('');

    let chart: unknown = nothing;
    let markup = '';
    let label = `${this.title || 'Chart'} ${this.type} chart`;
    if (!this.series.length || !values.length) {
      chart = html`<div class="empty">No data for this period</div>`;
    } else if (this.type === 'pie') {
      const { slices, total } = this.pie();
      label = `${this.title || 'Chart'} donut chart`;
      markup = `${slices
        .map(({ d, index }) => `<path class="slice s${index % 6}" d="${d}"></path>`)
        .join('')}<circle class="donut-hole" cx="${W / 2}" cy="${H / 2}" r="58"></circle><text class="donut-label" x="${W / 2}" y="${H / 2 + 2}">${total.toLocaleString('en-US')}</text><text class="donut-sub" x="${W / 2}" y="${H / 2 + 18}">${this.esc(this.subtitle || 'total')}</text>`;
    } else if (this.type === 'bar') {
      const band = width / Math.max(1, this.categories.length);
      const barWidth = Math.max(4, Math.min(26, (band - 8) / Math.max(1, this.series.length)));
      const bars = this.series
        .map((item, seriesIndex) =>
          item.values
            .map((value, index) => {
              const x = PAD.left + index * band + (band - barWidth * this.series.length) / 2 + seriesIndex * barWidth;
              const barHeight = (value / max) * height;
              return `<rect class="bar s${seriesIndex % 6}" x="${x}" y="${PAD.top + height - barHeight}" width="${Math.max(2, barWidth - 2)}" height="${barHeight}" rx="2"></rect>`;
            })
            .join(''),
        )
        .join('');
      label = `${this.title || 'Chart'} bar chart`;
      markup = `${grid}${bars}${xLabels}`;
    } else {
      const areas =
        this.type === 'area'
          ? this.series.map((item, index) => `<path class="area s${index % 6}" d="${this.areaPath(item.values, max)}"></path>`).join('')
          : '';
      const lines = this.series
        .map((item, index) => `<path class="line s${index % 6}" d="${this.linePath(item.values, max)}"></path>`)
        .join('');
      const dots = this.series
        .map((item, seriesIndex) =>
          item.values
            .map((value, index) => {
              const x = PAD.left + (item.values.length === 1 ? width / 2 : (index / (item.values.length - 1)) * width);
              const y = PAD.top + height - (value / max) * height;
              return `<circle class="dot s${seriesIndex % 6}" cx="${x}" cy="${y}" r="2.6"></circle>`;
            })
            .join(''),
        )
        .join('');
      markup = `${grid}${areas}${lines}${dots}${xLabels}`;
    }

    if (markup) {
      chart = html`<svg viewBox=${`0 0 ${W} ${H}`} role="img" aria-label=${label}>${unsafeSVG(markup)}</svg>`;
    }

    return html`
      <div class="card" part="chart">
        ${this.title || this.subtitle
          ? html`<div class="head">
              <span class="title">${this.title}</span>
              <span class="subtitle">${this.subtitle}</span>
            </div>`
          : nothing}
        <div class="plot">${chart}</div>
        ${this.showLegend && this.series.length
          ? html`<div class="legend">
              ${this.type === 'pie'
                ? this.categories.map(
                    (label, index) => html`<span class=${`legend-item s${index % 6}`}>
                      <span class="swatch"></span>${label}
                    </span>`,
                  )
                : this.series.map(
                    (item, index) => html`<span class=${`legend-item s${index % 6}`}>
                      <span class="swatch"></span>${item.label}
                    </span>`,
                  )}
            </div>`
          : nothing}
        <table class="sr-only">
          <caption>${this.title || 'Chart data'}</caption>
          <thead>
            <tr><th>Category</th>${this.series.map((item) => html`<th>${item.label}</th>`)}</tr>
          </thead>
          <tbody>
            ${this.categories.map(
              (category, index) => html`<tr>
                <td>${category}</td>
                ${this.series.map((item) => html`<td>${item.values[index] ?? 0}</td>`)}
              </tr>`,
            )}
          </tbody>
        </table>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-chart': DChart;
  }
}
