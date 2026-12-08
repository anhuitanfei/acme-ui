import { css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export type ChartType = 'line' | 'area' | 'bar' | 'pie' | 'scatter';
export type ChartAxis = 'left' | 'right';
export type ChartLegendPosition = 'top' | 'bottom' | 'right' | 'none';
export type ChartBarMode = 'grouped' | 'stacked';

export interface ChartSeries {
  label: string;
  values: number[];
  axis?: ChartAxis;
  color?: string;
}

export interface ChartTooltipPoint {
  seriesName: string;
  value: number;
  formattedValue: string;
  color: string;
  axis: ChartAxis;
}

export interface ChartTooltipData {
  category: string;
  dataIndex: number;
  points: ChartTooltipPoint[];
  total: number;
  formattedTotal: string;
  percent?: number;
}

export interface ChartPointClickDetail {
  seriesName: string;
  dataIndex: number;
  value: number;
  category: string;
  percent?: number;
}

export interface ChartLegendChangeDetail {
  seriesName: string;
  hidden: boolean;
  hiddenSeries: string[];
}

interface Point {
  x: number;
  y: number;
  value: number;
  dataIndex: number;
  seriesIndex: number;
}

interface SeriesLayout {
  series: ChartSeries;
  index: number;
  axis: ChartAxis;
  color: string;
  points: Point[];
}

interface BarSegment {
  x: number;
  y: number;
  width: number;
  height: number;
  value: number;
  dataIndex: number;
  seriesIndex: number;
}

interface Slice {
  dataIndex: number;
  value: number;
  start: number;
  end: number;
  d: string;
  color: string;
}

interface AxisLayout {
  min: number;
  max: number;
  ticks: number[];
  project: (value: number) => number;
  title: string;
}

interface ChartModel {
  width: number;
  height: number;
  pad: { top: number; right: number; bottom: number; left: number };
  plotWidth: number;
  plotHeight: number;
  categories: string[];
  visible: SeriesLayout[];
  left: AxisLayout;
  right: AxisLayout | null;
  xPositions: number[];
  band: number;
  bars: BarSegment[];
  slices: Slice[];
  pieTotal: number;
  pieCx: number;
  pieCy: number;
  pieOuter: number;
  pieInner: number;
  hasData: boolean;
  allHidden: boolean;
}

interface ActivePoint {
  index: number;
  seriesIndex: number | null;
}

const TAU = Math.PI * 2;
const COLOR_PATTERN = /^[#a-zA-Z0-9(),.%\s/-]+$/;

let chartUid = 0;

const svgNumber = (value: number): string => (Number.isFinite(value) ? value.toFixed(2) : '0');

const escapeXml = (value: string | number): string =>
  String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });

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
      .chart-row {
        display: flex;
        align-items: stretch;
        gap: var(--ui-space-3);
      }
      .plot-wrap {
        position: relative;
        flex: 1 1 auto;
        min-width: 0;
      }
      svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
        touch-action: pan-y;
        border-radius: var(--ui-radius-sm);
      }
      svg:focus-visible {
        outline-offset: 4px;
      }
      .grid-line {
        stroke: var(--ui-color-border-subtle);
        stroke-width: 1;
      }
      .zero-line {
        stroke: var(--ui-color-text-subtle);
        stroke-opacity: 0.45;
        stroke-width: 1;
      }
      .axis-label {
        fill: var(--ui-color-text-subtle);
        font-size: 10px;
        font-family: var(--ui-font-sans);
        font-variant-numeric: tabular-nums;
      }
      .axis-title {
        fill: var(--ui-color-text-muted);
        font-size: 10px;
        font-family: var(--ui-font-sans);
        font-weight: 500;
      }
      .line {
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .area {
        fill-opacity: 0.12;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .dot {
        stroke: var(--ui-color-surface);
        stroke-width: 1.5;
        transition: r var(--ui-duration-fast) var(--ui-ease-standard), opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .dot.is-active {
        stroke-width: 2;
      }
      .bar {
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .slice {
        stroke: var(--ui-color-surface);
        stroke-width: 1;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .slice.is-active {
        stroke-width: 2;
      }
      .series-group {
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .series-group.is-dim {
        opacity: 0.28;
      }
      .band-highlight {
        fill: var(--ui-color-text);
        fill-opacity: 0.035;
      }
      .indicator {
        stroke: var(--ui-color-text-subtle);
        stroke-width: 1;
        stroke-dasharray: 3 3;
        stroke-opacity: 0.7;
        pointer-events: none;
      }
      .donut-hole {
        fill: var(--ui-color-surface);
        pointer-events: none;
      }
      .donut-label {
        fill: var(--ui-color-text);
        font-family: var(--ui-font-sans);
        font-size: 18px;
        font-weight: 600;
        text-anchor: middle;
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }
      .donut-sub {
        fill: var(--ui-color-text-subtle);
        font-family: var(--ui-font-sans);
        font-size: 10px;
        text-anchor: middle;
        pointer-events: none;
      }
      .marks.anim-a {
        animation: marks-in-a var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .marks.anim-b {
        animation: marks-in-b var(--ui-duration-slow) var(--ui-ease-standard);
      }
      @keyframes marks-in-a {
        from {
          opacity: 0;
        }
      }
      @keyframes marks-in-b {
        from {
          opacity: 0;
        }
      }
      .tooltip {
        position: absolute;
        top: 0;
        left: 0;
        z-index: 3;
        min-width: 120px;
        max-width: 260px;
        padding: 8px 10px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        color: var(--ui-color-text);
        font-size: 11px;
        line-height: 16px;
        pointer-events: none;
        will-change: transform;
      }
      .tooltip-head {
        margin-bottom: 6px;
        font-weight: 600;
        font-size: 11px;
        color: var(--ui-color-text);
      }
      .tooltip-list {
        display: grid;
        gap: 3px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .tooltip-list li {
        display: grid;
        grid-template-columns: 8px auto 1fr;
        align-items: center;
        gap: 6px;
      }
      .tooltip-list .tip-value,
      .tooltip-total span:last-child {
        text-align: right;
        font-variant-numeric: tabular-nums;
        font-weight: 600;
      }
      .tooltip-total {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        margin-top: 6px;
        padding-top: 6px;
        border-top: 1px solid var(--ui-color-border-subtle);
        color: var(--ui-color-text-subtle);
      }
      .tooltip-custom {
        white-space: pre-line;
        color: var(--ui-color-text);
      }
      .swatch {
        width: 8px;
        height: 8px;
        border-radius: 2px;
        background: var(--ui-color-chart-1);
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
      }
      .legend.is-bottom {
        margin-top: var(--ui-space-3);
        padding-top: var(--ui-space-3);
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      .legend.is-top {
        margin-bottom: var(--ui-space-3);
        padding-bottom: var(--ui-space-3);
        border-bottom: 1px solid var(--ui-color-border-subtle);
      }
      .legend.is-right {
        flex: 0 0 auto;
        flex-direction: column;
        align-content: flex-start;
        width: 132px;
        padding-left: var(--ui-space-3);
        border-left: 1px solid var(--ui-color-border-subtle);
      }
      .legend-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 2px;
        border-radius: var(--ui-radius-sm);
        font-size: 11px;
        color: var(--ui-color-text-muted);
        text-align: left;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .legend-item:hover {
        color: var(--ui-color-text);
      }
      .legend-item[aria-pressed='false'] {
        opacity: 0.45;
        text-decoration: line-through;
      }
      .legend-item .swatch.is-hidden {
        background: var(--ui-color-text-subtle);
      }
      .status {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 160px;
        padding: var(--ui-space-4);
        text-align: center;
        font-size: 12px;
        color: var(--ui-color-text-subtle);
      }
      .status strong {
        color: var(--ui-color-text);
        font-weight: 600;
      }
      .status.is-error strong {
        color: var(--ui-color-danger);
      }
      .spinner {
        width: 20px;
        height: 20px;
        border: 2px solid var(--ui-color-border-subtle);
        border-top-color: var(--ui-color-primary);
        border-radius: 50%;
        animation: chart-spin 760ms linear infinite;
      }
      @keyframes chart-spin {
        to {
          transform: rotate(360deg);
        }
      }
      .live {
        position: absolute;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 11px;
      }
      @media (prefers-reduced-motion: reduce) {
        .marks.anim-a,
        .marks.anim-b,
        .spinner {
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
  @property({ reflect: true, attribute: 'legend-position' }) legendPosition: ChartLegendPosition = 'bottom';
  @property({ reflect: true, attribute: 'bar-mode' }) barMode: ChartBarMode = 'grouped';
  @property({ type: Boolean, reflect: true }) donut = true;
  @property({ type: Number, attribute: 'chart-height' }) chartHeight = 260;
  @property({ type: Number, attribute: 'tick-count' }) tickCount = 5;
  @property() unit = '';
  @property({ type: Boolean, reflect: true, attribute: 'thousand-separator' }) thousandSeparator = true;
  @property() xAxisTitle = '';
  @property() yAxisTitle = '';
  @property() y2AxisTitle = '';
  @property({ type: Number, attribute: 'y-min' }) yMin?: number;
  @property({ type: Number, attribute: 'y-max' }) yMax?: number;
  @property({ type: Number, attribute: 'y2-min' }) y2Min?: number;
  @property({ type: Number, attribute: 'y2-max' }) y2Max?: number;
  @property({ attribute: false }) valueFormatter?: (value: number) => string;
  @property({ attribute: false }) axisFormatter?: (value: number, axis: ChartAxis) => string;
  @property({ attribute: false }) tooltipFormatter?: (data: ChartTooltipData) => string | null | undefined;
  @property() totalLabel = 'Total';
  @property() shareLabel = 'Share';
  @property({ type: Boolean, reflect: true }) loading = false;
  @property({ reflect: true }) error = '';
  @property({ type: Boolean, reflect: true }) unauthorized = false;
  @property() loadingText = 'Loading chart…';
  @property() errorText = 'Unable to load chart data';
  @property() unauthorizedText = 'You do not have access to this chart';
  @property() emptyText = 'No data for this period';
  @property() hiddenText = 'All series are hidden';
  @property({ type: Boolean, reflect: true }) animation = true;
  @property() ariaLabel = '';

  @state() private chartWidth = 640;
  @state() private active: ActivePoint | null = null;
  @state() private hiddenSeriesIndices: number[] = [];
  @state() private hiddenSliceIndices: number[] = [];
  @state() private animKey = 0;

  @query('.plot-wrap') private wrapEl?: HTMLDivElement;
  @query('.tooltip') private tooltipEl?: HTMLDivElement;

  private model?: ChartModel;
  private observer?: ResizeObserver;
  private observedElement?: HTMLElement;
  private pointer = { x: 0, y: 0 };
  private touchActive = false;
  private dataSignature = '';
  private seriesKey = '';
  private categoriesKey = '';
  private readonly uid = `d-chart-${++chartUid}`;

  override connectedCallback(): void {
    super.connectedCallback();
    this.pointer = { x: 0, y: 0 };
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer?.disconnect();
    this.observer = undefined;
    this.observedElement = undefined;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('series')) {
      const key = JSON.stringify(this.series.map((item) => [item.label, item.values.length, item.axis ?? 'left']));
      if (key !== this.seriesKey) {
        this.seriesKey = key;
        this.hiddenSeriesIndices = [];
        this.active = null;
      }
    }
    if (changed.has('categories')) {
      const key = JSON.stringify(this.categories);
      if (key !== this.categoriesKey) {
        this.categoriesKey = key;
        this.hiddenSliceIndices = [];
        this.active = null;
      }
    }
    if (changed.has('series') || changed.has('categories') || changed.has('type') || changed.has('barMode')) {
      const signature = JSON.stringify([
        this.type,
        this.barMode,
        this.categories,
        this.series.map((item) => [item.label, item.values, item.axis ?? 'left', item.color ?? '']),
      ]);
      if (signature !== this.dataSignature) {
        this.dataSignature = signature;
        this.animKey = (this.animKey + 1) % 1000;
      }
    }
  }

  override firstUpdated(): void {
    const width = this.wrapEl?.clientWidth ?? 0;
    if (width > 0) this.chartWidth = Math.max(240, Math.round(width));
    this.observeResize();
  }

  override updated(): void {
    this.observeResize();
    this.placeTooltip();
  }

  private observeResize(): void {
    const element = this.wrapEl;
    if (!element || this.observedElement === element) return;
    this.observer?.disconnect();
    this.observedElement = element;
    if (typeof ResizeObserver === 'undefined') return;
    this.observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      const next = Math.max(240, Math.round(width));
      if (width > 0 && next !== this.chartWidth) this.chartWidth = next;
    });
    this.observer.observe(element);
  }

  private safeColor(series: ChartSeries, index: number): string {
    const raw = series.color?.trim();
    return raw && COLOR_PATTERN.test(raw) ? raw : `var(--ui-color-chart-${(index % 6) + 1})`;
  }

  private formatValue(value: number): string {
    if (this.valueFormatter) {
      try {
        const custom = this.valueFormatter(value);
        if (custom != null) return custom;
      } catch {
        /* fall through to the default formatter */
      }
    }
    const formatted = this.thousandSeparator
      ? value.toLocaleString('en-US', { maximumFractionDigits: 2 })
      : String(Math.round(value * 100) / 100);
    return this.unit ? `${formatted}${this.unit}` : formatted;
  }

  private formatAxis(value: number, side: ChartAxis = 'left'): string {
    if (this.axisFormatter) {
      try {
        const custom = this.axisFormatter(value, side);
        if (custom != null) return custom;
      } catch {
        /* fall through to the default formatter */
      }
    }
    const abs = Math.abs(value);
    const short = (input: number): string => {
      const rounded = Math.round(input * 10) / 10;
      return String(rounded).replace(/\.0$/, '');
    };
    if (abs >= 1_000_000) return `${short(value / 1_000_000)}M`;
    if (abs >= 10_000) return `${short(value / 1000)}k`;
    if (this.thousandSeparator) {
      return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
    }
    return String(Math.round(value * 100) / 100);
  }

  private niceStep(range: number, count: number): number {
    if (!Number.isFinite(range) || range <= 0) return 1;
    const rough = range / Math.max(1, count - 1);
    const power = Math.pow(10, Math.floor(Math.log10(rough)));
    const normalized = rough / power;
    const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
    return step * power;
  }

  private makeScale(
    values: number[],
    options: { min?: number; max?: number; includeZero: boolean },
    top: number,
    height: number,
    title: string,
  ): AxisLayout {
    let dataMin = values.length ? Math.min(...values) : 0;
    let dataMax = values.length ? Math.max(...values) : 1;
    if (!Number.isFinite(dataMin)) dataMin = 0;
    if (!Number.isFinite(dataMax)) dataMax = 1;
    if (options.includeZero) {
      dataMin = Math.min(0, dataMin);
      dataMax = Math.max(0, dataMax);
    }
    if (dataMin === dataMax) {
      if (dataMin === 0) {
        dataMax = 1;
      } else {
        const delta = Math.abs(dataMin) * 0.1;
        dataMin -= delta;
        dataMax += delta;
        if (options.includeZero) dataMin = Math.min(0, dataMin);
      }
    }
    let min = options.min ?? dataMin;
    let max = options.max ?? dataMax;
    if (max <= min) max = min + (options.max != null ? 1 : Math.abs(min) || 1);
    const count = Math.max(2, Math.min(10, Math.round(this.tickCount) || 5));
    const step = this.niceStep(max - min, count);
    if (options.min == null) min = Math.floor(min / step) * step;
    if (options.max == null) max = Math.ceil(max / step) * step;
    if (max <= min) max = min + step;
    const ticks: number[] = [];
    for (let value = min; value <= max + step * 1e-6 && ticks.length < 24; value += step) {
      ticks.push(Math.round(value * 1e6) / 1e6);
    }
    if (ticks.length < 2) ticks.push(max);
    return {
      min,
      max,
      ticks,
      project: (value: number) => top + height - ((value - min) / (max - min)) * height,
      title,
    };
  }

  private buildModel(): ChartModel {
    const width = Math.max(240, Math.round(this.chartWidth));
    const height = Math.max(160, Math.round(this.chartHeight || 260));
    const hidden = new Set(this.hiddenSeriesIndices);
    const categories =
      this.categories.length > 0
        ? this.categories
        : Array.from({ length: Math.max(0, ...this.series.map((item) => item.values.length)) }, (_, index) => String(index + 1));
    const count = Math.max(1, categories.length, ...this.series.map((item) => item.values.length));
    const visible = this.series
      .map((series, index) => ({ series, index }))
      .filter(({ index }) => !hidden.has(index));
    const hasRight = this.type !== 'pie' && visible.some(({ series }) => series.axis === 'right');

    const pad =
      this.type === 'pie'
        ? { top: 8, right: 8, bottom: 8, left: 8 }
        : {
            top: 18,
            right: hasRight ? (this.y2AxisTitle ? 58 : 44) : 18,
            bottom: this.xAxisTitle ? 46 : 30,
            left: this.yAxisTitle ? 58 : 44,
          };
    const plotWidth = Math.max(10, width - pad.left - pad.right);
    const plotHeight = Math.max(10, height - pad.top - pad.bottom);

    const leftSeries = visible.filter(({ series }) => series.axis !== 'right');
    const rightSeries = visible.filter(({ series }) => series.axis === 'right');
    const collect = (items: Array<{ series: ChartSeries }>): number[] => {
      const values: number[] = [];
      for (const { series } of items) {
        for (const value of series.values) if (Number.isFinite(value)) values.push(value);
      }
      return values;
    };
    const stacked = this.type === 'bar' && this.barMode === 'stacked';
    const stackTotals = (items: Array<{ series: ChartSeries }>): number[] => {
      if (!stacked) return collect(items);
      const positive = Array.from({ length: count }, () => 0);
      const negative = Array.from({ length: count }, () => 0);
      for (const { series } of items) {
        for (let index = 0; index < count; index += 1) {
          const value = series.values[index];
          if (!Number.isFinite(value)) continue;
          if (value >= 0) positive[index] += value;
          else negative[index] += value;
        }
      }
      return [...positive, ...negative];
    };
    const includeZero = this.type === 'bar' || this.type === 'area';

    let left: AxisLayout;
    if (this.type === 'pie') {
      left = this.makeScale([0, 1], { includeZero: true }, pad.top, plotHeight, '');
    } else {
      left = this.makeScale(
        stackTotals(leftSeries),
        { min: this.yMin, max: this.yMax, includeZero },
        pad.top,
        plotHeight,
        this.yAxisTitle,
      );
    }
    const right =
      hasRight && this.type !== 'pie'
        ? this.makeScale(
            stackTotals(rightSeries),
            { min: this.y2Min, max: this.y2Max, includeZero },
            pad.top,
            plotHeight,
            this.y2AxisTitle,
          )
        : null;

    const xPositions: number[] = [];
    for (let index = 0; index < count; index += 1) {
      if (this.type === 'bar') {
        xPositions.push(pad.left + (plotWidth / count) * (index + 0.5));
      } else {
        xPositions.push(count === 1 ? pad.left + plotWidth / 2 : pad.left + (index / (count - 1)) * plotWidth);
      }
    }
    const band = plotWidth / count;

    const visibleLayout: SeriesLayout[] = [];
    const bars: BarSegment[] = [];
    if (this.type !== 'pie') {
      for (const { series, index } of visible) {
        const axis: ChartAxis = series.axis === 'right' ? 'right' : 'left';
        const scale = axis === 'right' ? right ?? left : left;
        const color = this.safeColor(series, index);
        const points: Point[] = [];
        for (let dataIndex = 0; dataIndex < count; dataIndex += 1) {
          const raw = series.values[dataIndex];
          const value = Number.isFinite(raw) ? raw : 0;
          points.push({
            x: xPositions[dataIndex],
            y: scale.project(value),
            value,
            dataIndex,
            seriesIndex: index,
          });
        }
        visibleLayout.push({ series, index, axis, color, points });
      }

      if (this.type === 'bar' && visibleLayout.length) {
        const barWidth = Math.max(
          3,
          Math.min(30, stacked ? band * 0.58 : (band * 0.72) / Math.max(1, visibleLayout.length)),
        );
        if (stacked) {
          for (const axis of ['left', 'right'] as ChartAxis[]) {
            const group = visibleLayout.filter((item) => item.axis === axis);
            if (!group.length) continue;
            const scale = axis === 'right' ? right ?? left : left;
            for (let dataIndex = 0; dataIndex < count; dataIndex += 1) {
              let positiveBase = 0;
              let negativeBase = 0;
              for (const item of group) {
                const value = item.series.values[dataIndex];
                if (!Number.isFinite(value) || value === 0) continue;
                const base = value >= 0 ? positiveBase : negativeBase;
                const start = scale.project(base);
                const end = scale.project(base + value);
                const y = Math.min(start, end);
                const barHeight = Math.abs(start - end);
                bars.push({
                  x: xPositions[dataIndex] - barWidth / 2,
                  y,
                  width: barWidth,
                  height: barHeight,
                  value,
                  dataIndex,
                  seriesIndex: item.index,
                });
                if (value >= 0) positiveBase += value;
                else negativeBase += value;
              }
            }
          }
        } else {
          const totalWidth = barWidth * visibleLayout.length;
          visibleLayout.forEach((item, slot) => {
            const scale = item.axis === 'right' ? right ?? left : left;
            for (let dataIndex = 0; dataIndex < count; dataIndex += 1) {
              const value = item.series.values[dataIndex];
              if (!Number.isFinite(value) || value === 0) continue;
              const start = scale.project(0);
              const end = scale.project(value);
              bars.push({
                x: xPositions[dataIndex] - totalWidth / 2 + slot * barWidth,
                y: Math.min(start, end),
                width: Math.max(2, barWidth - 2),
                height: Math.abs(start - end),
                value,
                dataIndex,
                seriesIndex: item.index,
              });
            }
          });
        }
      }
    }

    const pieCx = pad.left + plotWidth / 2;
    const pieCy = pad.top + plotHeight / 2;
    const pieOuter = Math.max(20, Math.min(plotWidth, plotHeight) / 2 - 6);
    const pieInner = this.donut ? pieOuter * 0.62 : 0;
    const slices: Slice[] = [];
    let pieTotal = 0;
    if (this.type === 'pie') {
      const source = this.series[0]?.values ?? [];
      const sliceHidden = new Set(this.hiddenSliceIndices);
      const visibleValues = categories
        .map((_, index) => ({ index, value: source[index] }))
        .filter(({ index, value }) => !sliceHidden.has(index) && Number.isFinite(value) && (value as number) > 0);
      pieTotal = visibleValues.reduce((sum, item) => sum + (item.value as number), 0);
      let angle = -Math.PI / 2;
      for (const item of visibleValues) {
        const value = item.value as number;
        const sweep = (value / pieTotal) * TAU;
        const start = angle;
        const end = angle + sweep;
        angle = end;
        const color = this.safeColor(this.series[0], item.index);
        let d: string;
        if (sweep >= TAU - 1e-6) {
          if (pieInner > 0) {
            d = `M ${svgNumber(pieCx - pieOuter)} ${svgNumber(pieCy)} A ${svgNumber(pieOuter)} ${svgNumber(pieOuter)} 0 1 1 ${svgNumber(pieCx + pieOuter)} ${svgNumber(pieCy)} A ${svgNumber(pieOuter)} ${svgNumber(pieOuter)} 0 1 1 ${svgNumber(pieCx - pieOuter)} ${svgNumber(pieCy)} Z M ${svgNumber(pieCx - pieInner)} ${svgNumber(pieCy)} A ${svgNumber(pieInner)} ${svgNumber(pieInner)} 0 1 0 ${svgNumber(pieCx + pieInner)} ${svgNumber(pieCy)} A ${svgNumber(pieInner)} ${svgNumber(pieInner)} 0 1 0 ${svgNumber(pieCx - pieInner)} ${svgNumber(pieCy)} Z`;
          } else {
            d = `M ${svgNumber(pieCx - pieOuter)} ${svgNumber(pieCy)} A ${svgNumber(pieOuter)} ${svgNumber(pieOuter)} 0 1 1 ${svgNumber(pieCx + pieOuter)} ${svgNumber(pieCy)} A ${svgNumber(pieOuter)} ${svgNumber(pieOuter)} 0 1 1 ${svgNumber(pieCx - pieOuter)} ${svgNumber(pieCy)} Z`;
          }
        } else {
          const outerStart = [pieCx + pieOuter * Math.cos(start), pieCy + pieOuter * Math.sin(start)];
          const outerEnd = [pieCx + pieOuter * Math.cos(end), pieCy + pieOuter * Math.sin(end)];
          const large = sweep > Math.PI ? 1 : 0;
          if (pieInner > 0) {
            const innerEnd = [pieCx + pieInner * Math.cos(end), pieCy + pieInner * Math.sin(end)];
            const innerStart = [pieCx + pieInner * Math.cos(start), pieCy + pieInner * Math.sin(start)];
            d = `M ${svgNumber(outerStart[0])} ${svgNumber(outerStart[1])} A ${svgNumber(pieOuter)} ${svgNumber(pieOuter)} 0 ${large} 1 ${svgNumber(outerEnd[0])} ${svgNumber(outerEnd[1])} L ${svgNumber(innerEnd[0])} ${svgNumber(innerEnd[1])} A ${svgNumber(pieInner)} ${svgNumber(pieInner)} 0 ${large} 0 ${svgNumber(innerStart[0])} ${svgNumber(innerStart[1])} Z`;
          } else {
            d = `M ${svgNumber(pieCx)} ${svgNumber(pieCy)} L ${svgNumber(outerStart[0])} ${svgNumber(outerStart[1])} A ${svgNumber(pieOuter)} ${svgNumber(pieOuter)} 0 ${large} 1 ${svgNumber(outerEnd[0])} ${svgNumber(outerEnd[1])} Z`;
          }
        }
        slices.push({ dataIndex: item.index, value, start, end, d, color });
      }
    }

    const hasData =
      this.type === 'pie'
        ? pieTotal > 0
        : visibleLayout.length > 0 && visibleLayout.some((item) => item.series.values.some((value) => Number.isFinite(value)));
    const allHidden = this.type === 'pie' ? slices.length === 0 : visibleLayout.length === 0;

    return {
      width,
      height,
      pad,
      plotWidth,
      plotHeight,
      categories,
      visible: visibleLayout,
      left,
      right,
      xPositions,
      band,
      bars,
      slices,
      pieTotal,
      pieCx,
      pieCy,
      pieOuter,
      pieInner,
      hasData,
      allHidden,
    };
  }

  private renderAxis(axis: AxisLayout, side: ChartAxis, model: ChartModel): string {
    const anchorX = side === 'left' ? model.pad.left : model.width - model.pad.right;
    const dx = side === 'left' ? -8 : 8;
    const anchor = side === 'left' ? 'end' : 'start';
    return axis.ticks
      .map((tick) => {
        const y = axis.project(tick);
        const grid =
          side === 'left' && this.showGrid
            ? `<line class="grid-line" x1="${svgNumber(model.pad.left)}" y1="${svgNumber(y)}" x2="${svgNumber(model.pad.left + model.plotWidth)}" y2="${svgNumber(y)}"></line>`
            : '';
        const zero =
          side === 'left' && this.showGrid && Math.abs(tick) < 1e-9
            ? `<line class="zero-line" x1="${svgNumber(model.pad.left)}" y1="${svgNumber(y)}" x2="${svgNumber(model.pad.left + model.plotWidth)}" y2="${svgNumber(y)}"></line>`
            : '';
        return `${grid}${zero}<text class="axis-label" x="${svgNumber(anchorX + dx)}" y="${svgNumber(y + 3)}" text-anchor="${anchor}">${escapeXml(this.formatAxis(tick, side))}</text>`;
      })
      .join('');
  }

  private renderAxes(model: ChartModel): string {
    if (this.type === 'pie') return '';
    const parts: string[] = [];
    parts.push(this.renderAxis(model.left, 'left', model));
    if (model.right) parts.push(this.renderAxis(model.right, 'right', model));
    if (this.yAxisTitle) {
      parts.push(
        `<text class="axis-title" transform="translate(13 ${svgNumber(model.pad.top + model.plotHeight / 2)}) rotate(-90)" text-anchor="middle">${escapeXml(this.yAxisTitle)}</text>`,
      );
    }
    if (model.right && this.y2AxisTitle) {
      parts.push(
        `<text class="axis-title" transform="translate(${svgNumber(model.width - 11)} ${svgNumber(model.pad.top + model.plotHeight / 2)}) rotate(90)" text-anchor="middle">${escapeXml(this.y2AxisTitle)}</text>`,
      );
    }
    const labelY = model.height - model.pad.bottom + 16;
    const step = Math.max(1, Math.ceil(46 / Math.max(1, model.plotWidth / Math.max(1, model.categories.length))));
    model.categories.forEach((label, index) => {
      const last = model.categories.length - 1;
      if (!(index % step === 0 || index === last)) return;
      if (index !== 0 && index !== last && last - index < step * 0.6) return;
      const x = model.xPositions[index] ?? model.pad.left;
      const anchor = index === 0 ? 'start' : index === last ? 'end' : 'middle';
      parts.push(
        `<text class="axis-label" x="${svgNumber(x)}" y="${svgNumber(labelY)}" text-anchor="${anchor}">${escapeXml(label)}</text>`,
      );
    });
    if (this.xAxisTitle) {
      parts.push(
        `<text class="axis-title" x="${svgNumber(model.pad.left + model.plotWidth / 2)}" y="${svgNumber(model.height - 6)}" text-anchor="middle">${escapeXml(this.xAxisTitle)}</text>`,
      );
    }
    return parts.join('');
  }

  private renderMarks(model: ChartModel): string {
    if (this.type === 'pie') return this.renderPie(model);
    const active = this.active;
    const parts: string[] = [];

    if (this.type === 'bar' && active) {
      const x = model.xPositions[active.index] ?? 0;
      parts.push(
        `<rect class="band-highlight" x="${svgNumber(x - model.band / 2)}" y="${svgNumber(model.pad.top)}" width="${svgNumber(model.band)}" height="${svgNumber(model.plotHeight)}" rx="4"></rect>`,
      );
    }

    if (this.type === 'line' || this.type === 'area') {
      const baseY = Math.min(
        model.pad.top + model.plotHeight,
        Math.max(model.pad.top, model.left.project(0)),
      );
      model.visible.forEach((item) => {
        const xStart = item.points[0]?.x ?? model.pad.left;
        const xEnd = item.points[item.points.length - 1]?.x ?? model.pad.left;
        const line = item.points
          .map((point, index) => `${index === 0 ? 'M' : 'L'} ${svgNumber(point.x)} ${svgNumber(point.y)}`)
          .join(' ');
        const dim = active?.seriesIndex != null && active.seriesIndex !== item.index;
        const group: string[] = [];
        group.push(`<g class="series-group${dim ? ' is-dim' : ''}">`);
        if (this.type === 'area') {
          const area = `M ${svgNumber(xStart)} ${svgNumber(baseY)} L ${item.points
            .map((point) => `${svgNumber(point.x)} ${svgNumber(point.y)}`)
            .join(' L ')} L ${svgNumber(xEnd)} ${svgNumber(baseY)} Z`;
          group.push(`<path class="area" d="${area}" style="fill:${item.color}"></path>`);
        }
        group.push(`<path class="line" d="${line}" style="stroke:${item.color}"></path>`);
        const showDots = item.points.length <= 28 || active != null;
        if (showDots) {
          group.push(
            item.points
              .map((point) => {
                const isActive =
                  active?.index === point.dataIndex &&
                  (active.seriesIndex == null || active.seriesIndex === item.index);
                return `<circle class="dot${isActive ? ' is-active' : ''}" cx="${svgNumber(point.x)}" cy="${svgNumber(point.y)}" r="${isActive ? 4.5 : 3}" style="fill:${item.color}"></circle>`;
              })
              .join(''),
          );
        }
        group.push('</g>');
        parts.push(group.join(''));
      });
    } else if (this.type === 'scatter') {
      model.visible.forEach((item) => {
        const dim = active?.seriesIndex != null && active.seriesIndex !== item.index;
        parts.push(
          `<g class="series-group${dim ? ' is-dim' : ''}">${item.points
            .map((point) => {
              const isActive =
                active?.index === point.dataIndex &&
                (active.seriesIndex == null || active.seriesIndex === item.index);
              return `<circle class="dot${isActive ? ' is-active' : ''}" cx="${svgNumber(point.x)}" cy="${svgNumber(point.y)}" r="${isActive ? 6 : 4.5}" style="fill:${item.color}"></circle>`;
            })
            .join('')}</g>`,
        );
      });
    } else if (this.type === 'bar') {
      const bySeries = new Map<number, BarSegment[]>();
      for (const segment of model.bars) {
        const list = bySeries.get(segment.seriesIndex) ?? [];
        list.push(segment);
        bySeries.set(segment.seriesIndex, list);
      }
      for (const item of model.visible) {
        const segments = bySeries.get(item.index) ?? [];
        const dim = active?.seriesIndex != null && active.seriesIndex !== item.index;
        parts.push(
          `<g class="series-group${dim ? ' is-dim' : ''}">${segments
            .map(
              (segment) =>
                `<rect class="bar${active?.index === segment.dataIndex && (active.seriesIndex == null || active.seriesIndex === item.index) ? ' is-active' : ''}" x="${svgNumber(segment.x)}" y="${svgNumber(segment.y)}" width="${svgNumber(segment.width)}" height="${svgNumber(segment.height)}" rx="2" style="fill:${item.color}"></rect>`,
            )
            .join('')}</g>`,
        );
      }
    }

    if (active) {
      const x = model.xPositions[active.index] ?? 0;
      parts.push(
        `<line class="indicator" x1="${svgNumber(x)}" y1="${svgNumber(model.pad.top)}" x2="${svgNumber(x)}" y2="${svgNumber(model.pad.top + model.plotHeight)}"></line>`,
      );
      if (active.seriesIndex != null) {
        const series = model.visible.find((item) => item.index === active.seriesIndex);
        const point = series?.points[active.index];
        if (point) {
          parts.push(
            `<line class="indicator" x1="${svgNumber(model.pad.left)}" y1="${svgNumber(point.y)}" x2="${svgNumber(model.pad.left + model.plotWidth)}" y2="${svgNumber(point.y)}"></line>`,
          );
        }
      }
    }
    return parts.join('');
  }

  private renderPie(model: ChartModel): string {
    const parts: string[] = [];
    const active = this.active;
    model.slices.forEach((slice) => {
      const isActive = active?.index === slice.dataIndex;
      const dim = active != null && !isActive;
      parts.push(
        `<path class="slice${isActive ? ' is-active' : ''}${dim ? ' is-dim' : ''}" d="${slice.d}" style="fill:${slice.color};opacity:${dim ? 0.42 : 1}" fill-rule="evenodd"></path>`,
      );
    });
    if (model.pieInner > 0) {
      parts.push(
        `<circle class="donut-hole" cx="${svgNumber(model.pieCx)}" cy="${svgNumber(model.pieCy)}" r="${svgNumber(model.pieInner)}"></circle>`,
      );
    }
    const activeSlice = active ? model.slices.find((slice) => slice.dataIndex === active.index) : undefined;
    const label = activeSlice ? this.formatValue(activeSlice.value) : this.formatValue(model.pieTotal);
    const sub = activeSlice
      ? model.categories[activeSlice.dataIndex] ?? ''
      : this.subtitle || this.totalLabel;
    if (model.pieInner > 0) {
      parts.push(
        `<text class="donut-label" x="${svgNumber(model.pieCx)}" y="${svgNumber(model.pieCy + 2)}">${escapeXml(label)}</text>`,
        `<text class="donut-sub" x="${svgNumber(model.pieCx)}" y="${svgNumber(model.pieCy + 18)}">${escapeXml(sub)}</text>`,
      );
    }
    return parts.join('');
  }

  private buildChartMarkup(model: ChartModel): string {
    const animate = this.animation ? `anim-${this.animKey % 2 === 0 ? 'a' : 'b'}` : '';
    const marks = this.renderMarks(model);
    return `<g class="axes">${this.renderAxes(model)}</g><g class="marks ${animate}">${marks}</g>`;
  }

  private statusKind(): 'loading' | 'error' | 'unauthorized' | 'empty' | 'hidden' | null {
    if (this.loading) return 'loading';
    if (this.error) return 'error';
    if (this.unauthorized) return 'unauthorized';
    if (!this.series.length) return 'empty';
    const model = this.model;
    if (!model) return null;
    if (!model.hasData) return model.allHidden ? 'hidden' : 'empty';
    if (model.allHidden) return 'hidden';
    return null;
  }

  private renderStatus(kind: 'loading' | 'error' | 'unauthorized' | 'empty' | 'hidden'): unknown {
    if (kind === 'loading') {
      return html`<div class="status" role="status" aria-live="polite">
        <span class="spinner" aria-hidden="true"></span>
        <span>${this.loadingText}</span>
      </div>`;
    }
    if (kind === 'error') {
      return html`<div class="status is-error" role="alert">
        <strong>${this.errorText}</strong>
        <span>${this.error}</span>
      </div>`;
    }
    if (kind === 'unauthorized') {
      return html`<div class="status" role="status">
        <strong>${this.unauthorizedText}</strong>
      </div>`;
    }
    return html`<div class="status" role="status">
      <span>${kind === 'hidden' ? this.hiddenText : this.emptyText}</span>
    </div>`;
  }

  private activeData(model: ChartModel): ChartTooltipData | null {
    const active = this.active;
    if (!active) return null;
    if (this.type === 'pie') {
      const slice = model.slices.find((item) => item.dataIndex === active.index);
      if (!slice || model.pieTotal <= 0) return null;
      const category = model.categories[slice.dataIndex] ?? '';
      const percent = (slice.value / model.pieTotal) * 100;
      return {
        category,
        dataIndex: slice.dataIndex,
        points: [
          {
            seriesName: this.series[0]?.label ?? category,
            value: slice.value,
            formattedValue: this.formatValue(slice.value),
            color: slice.color,
            axis: 'left',
          },
        ],
        total: model.pieTotal,
        formattedTotal: this.formatValue(model.pieTotal),
        percent,
      };
    }
    const points: ChartTooltipPoint[] = [];
    for (const item of model.visible) {
      const raw = item.series.values[active.index];
      if (!Number.isFinite(raw)) continue;
      points.push({
        seriesName: item.series.label,
        value: raw,
        formattedValue: this.formatValue(raw),
        color: item.color,
        axis: item.axis,
      });
    }
    if (!points.length) return null;
    const total = points.reduce((sum, point) => sum + (Number.isFinite(point.value) ? point.value : 0), 0);
    return {
      category: model.categories[active.index] ?? '',
      dataIndex: active.index,
      points,
      total,
      formattedTotal: this.formatValue(total),
    };
  }

  private renderTooltip(model: ChartModel): unknown {
    const data = this.activeData(model);
    if (!data) return nothing;
    let custom: string | null | undefined;
    if (this.tooltipFormatter) {
      try {
        custom = this.tooltipFormatter(data);
      } catch {
        custom = undefined;
      }
    }
    return html`<div class="tooltip" part="tooltip" aria-hidden="true">
      <div class="tooltip-head">${data.category}</div>
      ${custom != null
        ? html`<div class="tooltip-custom">${custom}</div>`
        : html`<ul class="tooltip-list">
              ${data.points.map(
                (point) => html`<li>
                  <span class="swatch" style=${`background:${point.color}`}></span>
                  <span class="tip-label">${point.seriesName}</span>
                  <span class="tip-value">${point.formattedValue}</span>
                </li>`,
              )}
            </ul>
            ${data.points.length > 1
              ? html`<div class="tooltip-total">
                  <span>${this.totalLabel}</span><span>${data.formattedTotal}</span>
                </div>`
              : nothing}
            ${data.percent != null
              ? html`<div class="tooltip-total">
                  <span>${this.shareLabel}</span><span>${data.percent.toFixed(data.percent < 10 ? 1 : 0)}%</span>
                </div>`
              : nothing}`}
    </div>`;
  }

  private placeTooltip(): void {
    const tooltip = this.tooltipEl;
    const wrap = this.wrapEl;
    if (!tooltip || !wrap) return;
    const width = wrap.clientWidth;
    const height = wrap.clientHeight;
    if (!width || !height) return;
    const tipWidth = tooltip.offsetWidth;
    const tipHeight = tooltip.offsetHeight;
    let x = this.pointer.x + 14;
    let y = this.pointer.y + 14;
    if (x + tipWidth > width - 4) x = this.pointer.x - tipWidth - 14;
    if (y + tipHeight > height - 4) y = this.pointer.y - tipHeight - 14;
    x = Math.max(4, Math.min(x, width - tipWidth - 4));
    y = Math.max(4, Math.min(y, height - tipHeight - 4));
    tooltip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  }

  private localPoint(event: PointerEvent | MouseEvent): { x: number; y: number } {
    const wrap = this.wrapEl;
    if (!wrap) return { x: 0, y: 0 };
    const rect = wrap.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  private scalePoint(point: { x: number; y: number }): { x: number; y: number } {
    const model = this.model;
    const wrap = this.wrapEl;
    if (!model || !wrap) return point;
    const rect = wrap.getBoundingClientRect();
    return {
      x: (point.x / Math.max(1, rect.width)) * model.width,
      y: (point.y / Math.max(1, rect.height)) * model.height,
    };
  }

  private hitTest(point: { x: number; y: number }): ActivePoint | null {
    const model = this.model;
    if (!model) return null;
    const scaled = this.scalePoint(point);
    if (this.type === 'pie') {
      if (model.slices.length === 0) return null;
      const dx = scaled.x - model.pieCx;
      const dy = scaled.y - model.pieCy;
      const distance = Math.hypot(dx, dy);
      if (distance > model.pieOuter + 6) return null;
      let angle = Math.atan2(dy, dx) + Math.PI / 2;
      if (angle < 0) angle += TAU;
      const slice = model.slices.find((item) => {
        const start = ((item.start + Math.PI / 2) % TAU + TAU) % TAU;
        let end = ((item.end + Math.PI / 2) % TAU + TAU) % TAU;
        if (end <= start) end += TAU;
        const probe = angle < start ? angle + TAU : angle;
        return probe >= start && probe <= end;
      });
      return slice ? { index: slice.dataIndex, seriesIndex: 0 } : null;
    }
    if (
      scaled.x < model.pad.left - 10 ||
      scaled.x > model.pad.left + model.plotWidth + 10 ||
      scaled.y < model.pad.top - 10 ||
      scaled.y > model.pad.top + model.plotHeight + 10
    ) {
      return null;
    }
    let index: number;
    if (this.type === 'bar') {
      index = Math.floor((scaled.x - model.pad.left) / model.band);
    } else {
      let best = Infinity;
      index = 0;
      model.xPositions.forEach((x, candidate) => {
        const distance = Math.abs(x - scaled.x);
        if (distance < best) {
          best = distance;
          index = candidate;
        }
      });
    }
    if (index < 0 || index >= model.categories.length) return null;

    if (this.type === 'bar') {
      const segment = model.bars.find(
        (item) =>
          item.dataIndex === index &&
          scaled.x >= item.x - 2 &&
          scaled.x <= item.x + item.width + 2 &&
          scaled.y >= item.y - 2 &&
          scaled.y <= item.y + item.height + 2,
      );
      if (segment) return { index, seriesIndex: segment.seriesIndex };
      const nearest = model.visible[0];
      return { index, seriesIndex: nearest ? nearest.index : null };
    }

    let seriesIndex: number | null = null;
    let nearestY = Infinity;
    for (const item of model.visible) {
      const value = item.series.values[index];
      if (!Number.isFinite(value)) continue;
      const y = item.points[index]?.y;
      if (y == null) continue;
      const distance = Math.abs(y - scaled.y);
      if (distance < nearestY && distance <= 34) {
        nearestY = distance;
        seriesIndex = item.index;
      }
    }
    return { index, seriesIndex };
  }

  private setActive(hit: ActivePoint, point: { x: number; y: number }): void {
    this.pointer = point;
    if (this.active?.index === hit.index && this.active?.seriesIndex === hit.seriesIndex) {
      this.placeTooltip();
      return;
    }
    this.active = hit;
  }

  private close(): void {
    if (this.active) this.active = null;
  }

  private onPointerDown(event: PointerEvent): void {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    const local = this.localPoint(event);
    this.pointer = local;
    const hit = this.hitTest(local);
    if (!hit) {
      this.close();
      return;
    }
    this.touchActive = event.pointerType === 'touch';
    this.setActive(hit, local);
  }

  private onPointerMove(event: PointerEvent): void {
    if (event.pointerType === 'touch' && !this.touchActive) return;
    const local = this.localPoint(event);
    this.pointer = local;
    const hit = this.hitTest(local);
    if (!hit) {
      if (this.active) this.active = null;
      return;
    }
    this.setActive(hit, local);
  }

  private onPointerUp(): void {
    this.touchActive = false;
  }

  private onPointerLeave(event: PointerEvent): void {
    if (event.pointerType === 'touch') return;
    this.close();
  }

  private onClick(event: MouseEvent): void {
    if (event.detail === 0) return;
    const local = this.localPoint(event);
    const hit = this.hitTest(local);
    if (!hit) {
      this.close();
      return;
    }
    this.pointer = local;
    this.setActive(hit, local);
    this.emitPoint(hit);
  }

  private emitPoint(hit: ActivePoint): void {
    const model = this.model;
    if (!model) return;
    if (this.type === 'pie') {
      const slice = model.slices.find((item) => item.dataIndex === hit.index);
      const category = model.categories[hit.index] ?? '';
      if (!slice) return;
      this.emit<ChartPointClickDetail>('d-point-click', {
        seriesName: this.series[0]?.label ?? category,
        dataIndex: hit.index,
        value: slice.value,
        category,
        percent: model.pieTotal > 0 ? (slice.value / model.pieTotal) * 100 : 0,
      });
      return;
    }
    const series =
      model.visible.find((item) => item.index === hit.seriesIndex) ??
      model.visible[0];
    if (!series) return;
    this.emit<ChartPointClickDetail>('d-point-click', {
      seriesName: series.series.label,
      dataIndex: hit.index,
      value: series.series.values[hit.index] ?? 0,
      category: model.categories[hit.index] ?? '',
    });
  }

  private keyboardAnchor(index: number, seriesIndex: number | null): { x: number; y: number } {
    const model = this.model;
    if (!model) return { x: 0, y: 0 };
    const x = model.xPositions[index] ?? model.pad.left + model.plotWidth / 2;
    const series = model.visible.find((item) => item.index === seriesIndex) ?? model.visible[0];
    const y = this.type === 'pie'
      ? model.pieCy
      : series?.points[index]?.y ?? model.pad.top + model.plotHeight / 2;
    return { x, y };
  }

  private onKeyDown(event: KeyboardEvent): void {
    const model = this.model;
    if (!model || model.categories.length === 0) return;
    const count = this.type === 'pie' ? model.slices.length : model.categories.length;
    if (!count) return;
    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Escape', 'Enter', ' '];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Escape') {
      this.close();
      return;
    }
    if (this.type === 'pie') {
      if (event.key === 'Enter' || event.key === ' ') {
        if (this.active) this.emitPoint(this.active);
        return;
      }
      const current = this.active ? Math.max(0, model.slices.findIndex((slice) => slice.dataIndex === this.active?.index)) : -1;
      let next = current;
      if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = count - 1;
      else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (current + 1 + count) % count;
      else next = (current - 1 + count) % count;
      const slice = model.slices[next];
      if (!slice) return;
      this.pointer = this.keyboardAnchor(slice.dataIndex, 0);
      this.active = { index: slice.dataIndex, seriesIndex: 0 };
      return;
    }
    const currentIndex = this.active?.index ?? -1;
    let index = currentIndex;
    if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = model.categories.length - 1;
    else if (event.key === 'ArrowRight') index = currentIndex < 0 ? 0 : Math.min(model.categories.length - 1, currentIndex + 1);
    else if (event.key === 'ArrowLeft') index = currentIndex < 0 ? 0 : Math.max(0, currentIndex - 1);
    else index = Math.max(0, currentIndex);

    let seriesIndex: number | null = this.active?.seriesIndex ?? null;
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const list = model.visible;
      if (list.length) {
        const current = list.findIndex((item) => item.index === seriesIndex);
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        const next = current < 0 ? 0 : (current + delta + list.length) % list.length;
        seriesIndex = list[next].index;
      }
    } else if (seriesIndex == null || !model.visible.some((item) => item.index === seriesIndex)) {
      seriesIndex = model.visible[0]?.index ?? null;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      if (this.active) this.emitPoint(this.active);
      return;
    }
    this.pointer = this.keyboardAnchor(index, seriesIndex);
    this.active = { index, seriesIndex };
  }

  private onFocus(): void {
    if (this.active) return;
    const model = this.model;
    if (!model) return;
    if (this.type === 'pie') {
      const slice = model.slices[0];
      if (!slice) return;
      this.pointer = this.keyboardAnchor(slice.dataIndex, 0);
      this.active = { index: slice.dataIndex, seriesIndex: 0 };
      return;
    }
    this.pointer = this.keyboardAnchor(0, model.visible[0]?.index ?? null);
    this.active = { index: 0, seriesIndex: model.visible[0]?.index ?? null };
  }

  private onBlur(): void {
    this.close();
  }

  private toggleSeries(index: number): void {
    const hidden = this.hiddenSeriesIndices.includes(index);
    this.hiddenSeriesIndices = hidden
      ? this.hiddenSeriesIndices.filter((item) => item !== index)
      : [...this.hiddenSeriesIndices, index];
    this.active = null;
    const seriesName = this.series[index]?.label ?? '';
    this.emit<ChartLegendChangeDetail>('d-legend-change', {
      seriesName,
      hidden: !hidden,
      hiddenSeries: this.hiddenSeriesIndices.map((item) => this.series[item]?.label ?? '').filter(Boolean),
    });
  }

  private toggleSlice(index: number): void {
    const hidden = this.hiddenSliceIndices.includes(index);
    this.hiddenSliceIndices = hidden
      ? this.hiddenSliceIndices.filter((item) => item !== index)
      : [...this.hiddenSliceIndices, index];
    this.active = null;
    const name = this.categories[index] ?? '';
    this.emit<ChartLegendChangeDetail>('d-legend-change', {
      seriesName: name,
      hidden: !hidden,
      hiddenSeries: this.hiddenSliceIndices.map((item) => this.categories[item] ?? '').filter(Boolean),
    });
  }

  private renderLegend(model: ChartModel): unknown {
    if (!this.showLegend || this.legendPosition === 'none') return nothing;
    const className = `legend is-${this.legendPosition}`;
    if (this.type === 'pie') {
      const hidden = new Set(this.hiddenSliceIndices);
      return html`<div class=${className} part="legend">
        ${model.categories.map(
          (label, index) => html`<button
            type="button"
            class="legend-item"
            aria-pressed=${hidden.has(index) ? 'false' : 'true'}
            title=${label}
            @click=${() => this.toggleSlice(index)}
          >
            <span class=${`swatch${hidden.has(index) ? ' is-hidden' : ''}`} style=${`background:${this.safeColor(this.series[0], index)}`}></span>
            <span>${label}</span>
          </button>`,
        )}
      </div>`;
    }
    const hidden = new Set(this.hiddenSeriesIndices);
    return html`<div class=${className} part="legend">
      ${this.series.map(
        (series, index) => html`<button
          type="button"
          class="legend-item"
          aria-pressed=${hidden.has(index) ? 'false' : 'true'}
          title=${series.label}
          @click=${() => this.toggleSeries(index)}
        >
          <span class=${`swatch${hidden.has(index) ? ' is-hidden' : ''}`} style=${`background:${this.safeColor(series, index)}`}></span>
          <span>${series.label}</span>
        </button>`,
      )}
    </div>`;
  }

  private ariaSummary(model: ChartModel): string {
    if (this.ariaLabel) return this.ariaLabel;
    const title = this.title ? `${this.title}. ` : '';
    const visibleCount = this.type === 'pie' ? model.slices.length : model.visible.length;
    const kind = this.type === 'pie' ? (this.donut ? 'Donut chart' : 'Pie chart') : `${this.type} chart`;
    const values = this.type === 'pie'
      ? `Total ${this.formatValue(model.pieTotal)} across ${visibleCount} categories`
      : `${visibleCount} ${visibleCount === 1 ? 'series' : 'series'} across ${model.categories.length} categories`;
    return `${title}${kind}, ${values}. Use the arrow keys to explore data points, Enter to select, Escape to close.`;
  }

  private announcement(model: ChartModel): string {
    const data = this.activeData(model);
    if (!data) return '';
    if (data.percent != null) {
      return `${data.category}: ${data.points[0]?.formattedValue ?? ''}, ${data.percent.toFixed(1)}%`;
    }
    return `${data.category}. ${data.points.map((point) => `${point.seriesName} ${point.formattedValue}`).join(', ')}.`;
  }

  private renderDataTable(model: ChartModel): unknown {
    if (!model.hasData) return nothing;
    const hidden = new Set(this.hiddenSeriesIndices);
    if (this.type === 'pie') {
      const hiddenSlices = new Set(this.hiddenSliceIndices);
      return html`<table class="sr-only">
        <caption>${this.title || 'Chart data'}</caption>
        <thead><tr><th scope="col">Category</th><th scope="col">Value</th><th scope="col">Share</th></tr></thead>
        <tbody>
          ${model.categories.map((category, index) => {
            const value = this.series[0]?.values[index];
            if (hiddenSlices.has(index) || !Number.isFinite(value)) return nothing;
            const share = model.pieTotal > 0 ? ((value as number) / model.pieTotal) * 100 : 0;
            return html`<tr><th scope="row">${category}</th><td>${this.formatValue(value as number)}</td><td>${share.toFixed(1)}%</td></tr>`;
          })}
        </tbody>
      </table>`;
    }
    const visible = this.series.map((series, index) => ({ series, index })).filter(({ index }) => !hidden.has(index));
    return html`<table class="sr-only">
      <caption>${this.title || 'Chart data'}</caption>
      <thead><tr><th scope="col">Category</th>${visible.map(({ series }) => html`<th scope="col">${series.label}</th>`)}</tr></thead>
      <tbody>
        ${model.categories.map(
          (category, index) => html`<tr>
            <th scope="row">${category}</th>
            ${visible.map(({ series }) => html`<td>${this.formatValue(series.values[index] ?? 0)}</td>`)}
          </tr>`,
        )}
      </tbody>
    </table>`;
  }

  override render() {
    const model = (this.model = this.buildModel());
    const status = this.statusKind();
    const showLegend = status === null || status === 'hidden';
    const legend = showLegend ? this.renderLegend(model) : nothing;
    const legendRight = showLegend && this.legendPosition === 'right';
    const legendTop = showLegend && this.legendPosition === 'top';
    const legendBottom = showLegend && this.legendPosition === 'bottom';
    const label = this.ariaSummary(model);
    const liveId = `${this.uid}-live`;

    const plot =
      status === null
        ? html`
            <svg
              viewBox=${`0 0 ${model.width} ${model.height}`}
              role="img"
              tabindex="0"
              aria-label=${label}
              aria-describedby=${liveId}
              style=${`height:${model.height}px`}
              @pointerdown=${this.onPointerDown}
              @pointermove=${this.onPointerMove}
              @pointerup=${this.onPointerUp}
              @pointerleave=${this.onPointerLeave}
              @click=${this.onClick}
              @keydown=${this.onKeyDown}
              @focus=${this.onFocus}
              @blur=${this.onBlur}
            >
              ${unsafeSVG(this.buildChartMarkup(model))}
            </svg>
            ${this.renderTooltip(model)}
          `
        : html`<div style=${`height:${model.height}px`}>${this.renderStatus(status)}</div>`;

    return html`
      <div class="card" part="chart">
        ${this.title || this.subtitle
          ? html`<div class="head">
              <span class="title">${this.title}</span>
              <span class="subtitle">${this.subtitle}</span>
            </div>`
          : nothing}
        ${legendTop ? legend : nothing}
        <div class="chart-row">
          <div class="plot-wrap">${plot}</div>
          ${legendRight ? legend : nothing}
        </div>
        ${legendBottom ? legend : nothing}
        <div class="sr-only live" id=${liveId} aria-live="polite">${status === null ? this.announcement(model) : ''}</div>
        ${this.renderDataTable(model)}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-chart': DChart;
  }
}
