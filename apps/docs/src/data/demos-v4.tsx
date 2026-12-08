import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import type { DemoProps } from './demos';
import type { ChartAxis, ChartTooltipData } from '@ui-kit/desktop/chart';
import { showToast } from '../lib/feedback';

const c = (locale: string, zh: string, en: string): string => (locale === 'zh' ? zh : en);

type DetailHandler = (detail: Record<string, unknown>) => void;

function useDetails<T extends HTMLElement>(handlers: Record<string, DetailHandler>) {
  const ref = useRef<T>(null);
  const saved = useRef(handlers);
  saved.current = handlers;
  const key = Object.keys(handlers).join('|');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const listeners = Object.entries(saved.current).map(([name, handler]) => {
      const listener = (event: Event) => handler((event as CustomEvent).detail as Record<string, unknown>);
      element.addEventListener(name, listener);
      return [name, listener] as const;
    });
    return () => listeners.forEach(([name, listener]) => element.removeEventListener(name, listener));
  }, [key]);

  return ref;
}

function Row({ children }: { children: ReactNode }) {
  return <div className="demo-row">{children}</div>;
}

function Stack({ children }: { children: ReactNode }) {
  return <div className="demo-stack">{children}</div>;
}

function MobilePage({ children }: { children: ReactNode }) {
  return <div className="m-page">{children}</div>;
}

const stepItemsFor = (locale: string) => [
  { id: 'cart', label: c(locale, '购物车', 'Cart'), description: c(locale, '3 件商品', '3 items') },
  { id: 'address', label: c(locale, '地址', 'Address'), description: c(locale, '柏林', 'Berlin') },
  { id: 'payment', label: c(locale, '支付', 'Payment'), description: c(locale, '银行卡', 'Card') },
  { id: 'review', label: c(locale, '确认', 'Review'), description: c(locale, '核对订单', 'Confirm') },
];

const DesktopStepsDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [current, setCurrent] = useState(1);
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setCurrent(Number(detail.index ?? 0)),
  });
  return (
    <Stack>
      <d-steps
        ref={ref}
        items={stepItemsFor(locale)}
        current={current}
        clickable
      ></d-steps>
      <Row>
        <d-button size="sm" variant="secondary" disabled={current === 0} onClick={() => setCurrent((value) => Math.max(0, value - 1))}>
          {c(locale, '上一步', 'Back')}
        </d-button>
        <d-button size="sm" variant="primary" disabled={current === 3} onClick={() => setCurrent((value) => Math.min(3, value + 1))}>
          {c(locale, '下一步', 'Continue')}
        </d-button>
        <span className="demo-note">{c(locale, `第 ${current + 1} 步，共 4 步`, `Step ${current + 1} of 4`)}</span>
      </Row>
    </Stack>
  );
};

const DesktopBreadcrumbsDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [path, setPath] = useState(c(locale, '设置', 'Settings'));
  const ref = useDetails<HTMLElement>({
    'd-navigate': (detail) => setPath(String(detail.label ?? '')),
  });
  return (
    <Stack>
      <d-breadcrumbs
        ref={ref}
        items={[
          { id: 'home', label: c(locale, '工作区', 'Workspace'), href: '#/components' },
          { id: 'project', label: 'Acme Storefront', href: '#/components/breadcrumbs' },
          { id: 'settings', label: c(locale, '设置', 'Settings') },
        ]}
      ></d-breadcrumbs>
      <p className="demo-note">{c(locale, `当前层级：${path}`, `Current level: ${path}`)}</p>
    </Stack>
  );
};

const DesktopSliderDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState(64);
  const ref = useDetails<HTMLElement>({
    'd-input': (detail) => setValue(Number(detail.value ?? 0)),
  });
  return (
    <Stack>
      <d-slider
        ref={ref}
        label={c(locale, '音量', 'Volume')}
        value={value}
        unit="%"
        show-value
      ></d-slider>
      <d-slider label={c(locale, '预算上限', 'Budget cap')} value={2800} min={500} max={5000} step={100} unit="$" show-value></d-slider>
      <d-slider label={c(locale, '禁用', 'Disabled')} value={40} disabled></d-slider>
      <p className="demo-note">{c(locale, '聚焦后使用方向键，Home/End 到边界。', 'Focus, then use arrow keys; Home/End jump to bounds.')}</p>
    </Stack>
  );
};

const DesktopDatePickerDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('2026-03-14');
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => {
      setValue(String(detail.value ?? ''));
      setOpen(false);
    },
    'd-open-change': (detail) => setOpen(Boolean(detail.open)),
  });
  return (
    <Stack>
      <p className="demo-note">
        {c(locale, '已选：', 'Selected: ')}
        <strong>{value}</strong>
        {c(locale, ' · 方向键换日，PageUp/PageDown 换月', ' · arrows change days, PageUp/PageDown change months')}
      </p>
      <d-date-picker
        ref={ref}
        label={c(locale, '开始日期', 'Start date')}
        value={value}
        open={open}
        locale={locale === 'zh' ? 'zh-CN' : 'en-US'}
        events={[
          { date: '2026-03-03', tone: 'violet' },
          { date: '2026-03-05', tone: 'mint' },
          { date: '2026-03-10', tone: 'orange' },
          { date: '2026-03-10', tone: 'sky' },
          { date: '2026-03-14', tone: 'pink' },
          { date: '2026-03-18', tone: 'lemon' },
          { date: '2026-03-24', tone: 'violet' },
          { date: '2026-03-27', tone: 'mint' },
        ]}
      ></d-date-picker>
    </Stack>
  );
};

const DesktopUploadDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [files, setFiles] = useState<Array<{ name: string; status: string }>>([]);
  const ref = useDetails<HTMLElement>({
    'd-files': (detail) => {
      const list = (detail.files as Array<{ name: string; status: string }>) ?? [];
      setFiles(list);
    },
  });
  return (
    <Stack>
      <d-upload
        ref={ref}
        accept=".png,.jpg,.pdf"
        label={c(locale, '拖拽文件到此处，或点击浏览', 'Drag files here, or click to browse')}
        hint={c(locale, 'PNG、JPG 或 PDF，单个不超过 10 MB', 'PNG, JPG or PDF up to 10 MB')}
      ></d-upload>
      <p className="demo-note">
        {files.length
          ? c(locale, `${files.length} 个文件 · 最后一个状态 ${files[files.length - 1].status}`, `${files.length} file(s) · last status ${files[files.length - 1].status}`)
          : c(locale, '拖入文件或点击浏览，上传会模拟进度。', 'Drop files or browse; upload progress is simulated.')}
      </p>
    </Stack>
  );
};

const DesktopRatingDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState(4);
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setValue(Number(detail.value ?? 0)),
  });
  return (
    <Stack>
      <d-rating ref={ref} label={c(locale, '评分', 'Rating')} value={value} show-value></d-rating>
      <d-rating label={c(locale, '只读', 'Read only')} value={4.5} readonly show-value></d-rating>
      <d-rating label={c(locale, '禁用', 'Disabled')} value={3} disabled></d-rating>
      <p className="demo-note">{c(locale, `当前 ${value} 星`, `${value} of 5 stars`)}</p>
    </Stack>
  );
};

const DesktopProgressDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <d-progress value={64} label={c(locale, '导入记录', 'Importing records')} show-value></d-progress>
    <d-progress value={82} tone="success" label={c(locale, '存储空间', 'Storage')} show-value></d-progress>
    <d-progress value={38} tone="warning" label={c(locale, '本月配额', 'Monthly quota')} show-value></d-progress>
    <d-progress value={12} tone="danger" label={c(locale, '可用余额', 'Balance left')} show-value></d-progress>
    <d-progress indeterminate label={c(locale, '正在同步', 'Syncing')}></d-progress>
  </Stack>
);

const DesktopProgressRingDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Row>
    <d-progress variant="ring" value={72} size={96} label="72%"></d-progress>
    <d-progress variant="ring" value={46} size={96} tone="warning" label="46%"></d-progress>
    <d-progress variant="ring" value={92} size={96} tone="success" label="92%"></d-progress>
    <span className="demo-note">{c(locale, '环形进度用于单个强指标。', 'Rings suit a single strong metric.')}</span>
  </Row>
);

const DesktopSkeletonDemo: ComponentType<DemoProps> = () => (
  <Stack>
    <d-skeleton lines={2} width="78%"></d-skeleton>
    <br />
    <Row>
      <d-skeleton variant="circle" size="48px"></d-skeleton>
      <d-skeleton variant="text" lines={3} width="220px"></d-skeleton>
    </Row>
    <br />
    <d-skeleton variant="rect" height="96px"></d-skeleton>
  </Stack>
);

const DesktopSkeletonCardDemo: ComponentType<DemoProps> = () => (
  <div className="demo-skeleton-card">
    <d-skeleton variant="rect" height="120px"></d-skeleton>
    <d-skeleton lines={2} width="86%"></d-skeleton>
    <Row>
      <d-skeleton variant="circle" size="28px"></d-skeleton>
      <d-skeleton width="120px"></d-skeleton>
    </Row>
  </div>
);

const DesktopEmptyDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <d-empty title={c(locale, '没有匹配结果', 'No results')} description={c(locale, '试试更宽泛的关键词。', 'Try a broader search term.')} icon="search">
      <d-button size="sm" variant="secondary" onClick={() => showToast(c(locale, '已清除筛选条件', 'Filters cleared'))}>{c(locale, '清除筛选', 'Clear filters')}</d-button>
    </d-empty>
  </Stack>
);

const DesktopStatisticDemo: ComponentType<DemoProps> = ({ locale }) => (
  <div className="demo-stat-grid">
    <d-statistic label={c(locale, '收入', 'Revenue')} value="$24,580" trend="up" trend-value="+12.4%"></d-statistic>
    <d-statistic label={c(locale, '活跃用户', 'Active users')} value="8,412" trend="up" trend-value="+3.1%"></d-statistic>
    <d-statistic label={c(locale, '流失率', 'Churn')} value="1.8%" trend="down" trend-value="−0.4%"></d-statistic>
  </div>
);

const DescriptionItems = [
  { label: '负责人', value: 'Lin Chen' },
  { label: '区域', value: 'eu-west-1' },
  { label: '运行时', value: 'Node 22' },
  { label: '上次部署', value: '2 分钟前' },
  { label: '提交', value: 'a41f9c2', span: 2 },
];

const DesktopDescriptionListDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <d-description-list
      bordered
      items={DescriptionItems.map((item) => ({
        ...item,
        label: c(locale, item.label, item.label),
        value: c(locale, item.value, item.value),
      }))}
    ></d-description-list>
  </Stack>
);

const TimelineItems = [
  { id: '1', title: '已部署到生产环境', description: '由 Lin Chen 完成', time: '09:42', tone: 'success' },
  { id: '2', title: '请求评审', description: '2 个文件变更', time: '09:18' },
  { id: '3', title: '构建失败', description: 'chart.ts 存在类型错误', time: '08:51', tone: 'danger' },
  { id: '4', title: '创建分支', description: 'feat/charts', time: '08:30', tone: 'info' },
];

const DesktopTimelineDemo: ComponentType<DemoProps> = ({ locale }) => (
  <d-timeline
    items={TimelineItems.map((item) => ({
      ...item,
      title: c(locale, item.title, item.title),
      description: c(locale, item.description, item.description),
    }))}
  ></d-timeline>
);

const DesktopPopoverDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({
    'd-open-change': (detail) => setOpen(Boolean(detail.open)),
  });
  return (
    <Stack>
      <d-popover ref={ref} label={c(locale, '部署详情', 'Deploy details')} title={c(locale, '生产环境', 'Production')} open={open}>
        <d-button slot="trigger" size="sm" variant="secondary">
          {c(locale, '部署详情', 'Deploy details')}
        </d-button>
        <p className="demo-popover-copy">
          {c(locale, '每次推送都会触发部署，平均耗时 42 秒。', 'Every push triggers a deploy; the median takes 42 seconds.')}
        </p>
        <d-button size="sm" variant="secondary" onClick={() => setOpen(false)}>
          {c(locale, '知道了', 'Got it')}
        </d-button>
      </d-popover>
      <span className="demo-note">{c(locale, 'Esc、点击外部或失焦都会关闭。', 'Esc, outside pointer or focus loss closes it.')}</span>
    </Stack>
  );
};

const DropdownItemsFor = (locale: string) => [
  { id: 'edit', label: c(locale, '编辑项目', 'Edit project'), shortcut: '⌘E' },
  { id: 'duplicate', label: c(locale, '创建副本', 'Duplicate'), shortcut: '⌘D' },
  { id: 'archive', label: c(locale, '归档', 'Archive'), disabled: true },
  { id: 'delete', label: c(locale, '删除', 'Delete'), danger: true, shortcut: '⌫' },
];

const DesktopDropdownDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [selected, setSelected] = useState('');
  const ref = useDetails<HTMLElement>({
    'd-select': (detail) => setSelected(String((detail.item as { label?: string } | undefined)?.label ?? '')),
  });
  return (
    <Stack>
      <Row>
        <d-dropdown
          ref={ref}
          label={c(locale, '更多操作', 'Actions')}
          items={DropdownItemsFor(locale)}
        >
          <d-button slot="trigger" variant="secondary" size="sm">
            {c(locale, '更多操作', 'Actions')}
          </d-button>
        </d-dropdown>
        <d-button variant="secondary" size="sm">{c(locale, '取消', 'Cancel')}</d-button>
        <span className="demo-note">{selected ? c(locale, `已选择：${selected}`, `Selected: ${selected}`) : ''}</span>
      </Row>
    </Stack>
  );
};

const TreeItems = [
  {
    id: 'src',
    label: 'src',
    children: [
      { id: 'src/app.ts', label: 'app.ts' },
      { id: 'src/chart.ts', label: 'chart.ts' },
      {
        id: 'src/components',
        label: 'components',
        children: [
          { id: 'src/components/button.ts', label: 'button.ts' },
          { id: 'src/components/chart.ts', label: 'chart.ts', badge: 'new' },
        ],
      },
    ],
  },
  { id: 'docs', label: 'docs', children: [{ id: 'docs/readme.md', label: 'readme.md' }] },
  { id: 'package.json', label: 'package.json' },
];

const DesktopTreeDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [expanded, setExpanded] = useState<string[]>(['src', 'src/components']);
  const [selected, setSelected] = useState('src/app.ts');
  const ref = useDetails<HTMLElement>({
    'd-expand': (detail) => setExpanded((detail.keys as string[]) ?? []),
    'd-select': (detail) => setSelected(String(detail.id ?? '')),
  });
  return (
    <Stack>
      <d-tree
        ref={ref}
        items={TreeItems.map((node) => ({ ...node, label: c(locale, node.label, node.label) }))}
        expandedKeys={expanded}
        selectedKey={selected}
      ></d-tree>
      <p className="demo-note">{c(locale, `已选 ${selected}`, `Selected ${selected}`)}</p>
    </Stack>
  );
};

const chartSeriesFor = (locale: string) => [
  { label: c(locale, '活跃', 'Active'), values: [420, 512, 468, 604, 688, 742, 690] },
  { label: c(locale, '新增', 'New'), values: [180, 220, 198, 256, 290, 312, 284] },
  { label: c(locale, '回访', 'Returning'), values: [260, 288, 274, 332, 356, 374, 348] },
];

const chartCategoriesFor = (locale: string) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => c(locale, day, day));

const ChartDemo = ({ locale, type }: DemoProps & { type: 'line' | 'area' | 'bar' | 'pie' | 'scatter' }) => (
  <d-chart
    type={type}
    title={c(locale, '每周活跃用户', 'Weekly active users')}
    subtitle={c(locale, '最近 7 天', 'Last 7 days')}
    categories={chartCategoriesFor(locale)}
    series={type === 'pie' ? [{ label: c(locale, '会话', 'Sessions'), values: [34, 26, 18, 12, 10] }] : chartSeriesFor(locale)}
  ></d-chart>
);

const DesktopChartLineDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [event, setEvent] = useState('');
  const ref = useDetails<HTMLElement>({
    'd-point-click': (detail) =>
      setEvent(
        c(
          locale,
          `点击：${String(detail.category)} · ${String(detail.seriesName)} = ${String(detail.value)}`,
          `Point click: ${String(detail.category)} · ${String(detail.seriesName)} = ${String(detail.value)}`,
        ),
      ),
    'd-legend-change': (detail) =>
      setEvent(
        c(
          locale,
          `图例：${String(detail.seriesName)} ${detail.hidden ? '已隐藏' : '已显示'}`,
          `Legend: ${String(detail.seriesName)} ${detail.hidden ? 'hidden' : 'shown'}`,
        ),
      ),
  });
  return (
    <Stack>
      <d-chart
        ref={ref}
        type="line"
        title={c(locale, '每周活跃用户', 'Weekly active users')}
        subtitle={c(locale, '最近 7 天', 'Last 7 days')}
        categories={chartCategoriesFor(locale)}
        series={chartSeriesFor(locale)}
        yAxisTitle={c(locale, '用户数', 'Users')}
        xAxisTitle={c(locale, '星期', 'Day')}
        unit=""
        legendPosition="bottom"
        hiddenText={c(locale, '全部系列已隐藏', 'All series are hidden')}
      ></d-chart>
      <p className="demo-note">
        {event ||
          c(
            locale,
            '悬停查看聚合 tooltip，点击数据点或图例验证事件。',
            'Hover for the aggregated tooltip; click a point or legend to verify events.',
          )}
      </p>
    </Stack>
  );
};
const DesktopChartAreaDemo: ComponentType<DemoProps> = ({ locale }) => <ChartDemo locale={locale} type="area" />;
const DesktopChartBarDemo: ComponentType<DemoProps> = ({ locale }) => <ChartDemo locale={locale} type="bar" />;
const DesktopChartScatterDemo: ComponentType<DemoProps> = ({ locale }) => (
  <d-chart
    type="scatter"
    title={c(locale, '渠道转化分布', 'Channel conversion spread')}
    subtitle={c(locale, '单点代表一周', 'One point per week')}
    categories={chartCategoriesFor(locale)}
    series={chartSeriesFor(locale)}
    yAxisTitle={c(locale, '转化数', 'Conversions')}
  ></d-chart>
);
const DesktopChartStackedDemo: ComponentType<DemoProps> = ({ locale }) => (
  <d-chart
    type="bar"
    barMode="stacked"
    title={c(locale, '渠道贡献堆叠', 'Channel contribution')}
    subtitle={c(locale, '堆叠柱状图', 'Stacked bars')}
    categories={chartCategoriesFor(locale)}
    series={chartSeriesFor(locale)}
    yAxisTitle={c(locale, '用户数', 'Users')}
    legendPosition="bottom"
  ></d-chart>
);
const DesktopChartPieDemo: ComponentType<DemoProps> = ({ locale }) => (
  <d-chart
    type="pie"
    title={c(locale, '流量来源', 'Traffic sources')}
    subtitle={c(locale, '本月', 'This month')}
    categories={[c(locale, '直接访问', 'Direct'), c(locale, '搜索', 'Search'), c(locale, '社交', 'Social'), c(locale, '推荐', 'Referral'), c(locale, '邮件', 'Email'), c(locale, '其他', 'Other')]}
    series={[{ label: c(locale, '会话', 'Sessions'), values: [30, 24, 17, 12, 10, 7] }]}
    totalLabel={c(locale, '合计', 'Total')}
    shareLabel={c(locale, '占比', 'Share')}
    tooltipFormatter={(data: ChartTooltipData) =>
      `${data.points[0]?.formattedValue ?? ''}\n${(data.percent ?? 0).toFixed(1)}% ${c(locale, '占总量', 'of total')}`
    }
  ></d-chart>
);
const DesktopChartAxesDemo: ComponentType<DemoProps> = ({ locale }) => (
  <d-chart
    type="line"
    title={c(locale, '收入与用户双轴', 'Revenue and users')}
    subtitle={c(locale, '左右双 Y 轴', 'Dual Y axes')}
    categories={chartCategoriesFor(locale)}
    series={[
      { label: c(locale, '用户', 'Users'), values: [420, 512, 468, 604, 688, 742, 690] },
      { label: c(locale, '收入', 'Revenue'), values: [12, 18, 15, 24, 28, 31, 30], axis: 'right' },
    ]}
    yAxisTitle={c(locale, '用户', 'Users')}
    y2AxisTitle={c(locale, '收入', 'Revenue')}
    yMin={0}
    y2Min={0}
    y2Max={40}
    legendPosition="right"
    axisFormatter={(value: number, axis?: ChartAxis) => (axis === 'right' ? `$${value}k` : value.toLocaleString('en-US'))}
    valueFormatter={(value: number) => (value >= 100 ? value.toLocaleString('en-US') : `$${value}k`)}
    tooltipFormatter={(data: ChartTooltipData) => data.points.map((point) => `${point.seriesName}: ${point.formattedValue}`).join('\n')}
  ></d-chart>
);
const DesktopChartStatesDemo: ComponentType<DemoProps> = ({ locale }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
    <d-chart
      loading
      loadingText={c(locale, '正在加载图表…', 'Loading chart…')}
      title={c(locale, '加载中', 'Loading')}
    ></d-chart>
    <d-chart
      error="503 Service Unavailable"
      errorText={c(locale, '图表加载失败', 'Chart failed to load')}
      title={c(locale, '错误', 'Error')}
    ></d-chart>
    <d-chart
      unauthorized
      unauthorizedText={c(locale, '无权查看该图表', 'No access to this chart')}
      title={c(locale, '无权限', 'Unauthorized')}
    ></d-chart>
    <d-chart
      title={c(locale, '空数据', 'Empty')}
      emptyText={c(locale, '该时间段没有数据', 'No data for this period')}
    ></d-chart>
  </div>
);

const DesktopAlertDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [key, setKey] = useState(0);
  const [closed, setClosed] = useState('');
  const ref = useDetails<HTMLDivElement>({
    'd-close': () => {
      setClosed(c(locale, '已关闭一条提示，2 秒后恢复。', 'One alert dismissed; resetting in 2 seconds.'));
      window.setTimeout(() => {
        setKey((value) => value + 1);
        setClosed('');
      }, 2000);
    },
  });
  return (
    <Stack>
      <div key={key} ref={ref} className="demo-alert-stack">
        <d-alert tone="info" title={c(locale, '新的共享设置', 'New sharing settings')} description={c(locale, '现在可以限制链接的有效期。', 'You can now limit link expiry.')} closable></d-alert>
        <d-alert tone="success" title={c(locale, '部署成功', 'Deployment succeeded')} description={c(locale, '生产环境已更新到 a41f9c2。', 'Production is now on a41f9c2.')} closable></d-alert>
        <d-alert tone="warning" title={c(locale, '配额即将用尽', 'Quota almost used')} description={c(locale, '本月剩余 8% 的构建分钟。', '8% of build minutes remain.')} closable></d-alert>
        <d-alert tone="danger" title={c(locale, '构建失败', 'Build failed')} description={c(locale, 'chart.ts 中存在类型错误。', 'Type error in chart.ts.')} closable></d-alert>
      </div>
      <p className="demo-note">{closed || c(locale, '四条语义色提示，均可关闭。', 'Four semantic tones, all dismissible.')}</p>
    </Stack>
  );
};

const MobileSliderDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState(48);
  const ref = useDetails<HTMLElement>({
    'm-input': (detail) => setValue(Number(detail.value ?? 0)),
  });
  return (
    <MobilePage>
      <div className="m-stack">
        <m-slider ref={ref} label={c(locale, '亮度', 'Brightness')} value={value} show-value unit="%"></m-slider>
        <m-slider label={c(locale, '字号', 'Text size')} value={3} min={1} max={6} show-value></m-slider>
        <m-slider label={c(locale, '禁用', 'Disabled')} value={20} disabled></m-slider>
      </div>
    </MobilePage>
  );
};

const MobileDatePickerDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('2026-03-14');
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({
    'm-change': (detail) => {
      setValue(String(detail.value ?? ''));
      setOpen(false);
    },
    'm-open-change': (detail) => setOpen(Boolean(detail.open)),
    'm-close': () => setOpen(false),
  });
  return (
    <MobilePage>
      <div className="m-stack">
        <m-date-picker
          ref={ref}
          label={c(locale, '出发日期', 'Departure')}
          value={value}
          open={open}
          locale={locale === 'zh' ? 'zh-CN' : 'en-US'}
        ></m-date-picker>
        <p className="demo-note">{c(locale, `已选 ${value}`, `Selected ${value}`)}</p>
      </div>
    </MobilePage>
  );
};

const MobileProgressDemo: ComponentType<DemoProps> = ({ locale }) => (
  <MobilePage>
    <div className="m-stack">
      <m-progress value={64} label={c(locale, '正在上传', 'Uploading')} show-value></m-progress>
      <m-progress value={92} tone="success" label={c(locale, '存储空间', 'Storage')} show-value></m-progress>
      <div className="m-row center">
        <m-progress variant="ring" value={72} size={76} label="72%"></m-progress>
        <m-progress variant="ring" value={46} size={76} tone="warning" label="46%"></m-progress>
      </div>
    </div>
  </MobilePage>
);

const MobileSkeletonDemo: ComponentType<DemoProps> = () => (
  <MobilePage>
    <div className="m-stack">
      <m-skeleton lines={2} width="84%"></m-skeleton>
      <div className="m-row">
        <m-skeleton variant="circle" size="44px"></m-skeleton>
        <m-skeleton variant="text" lines={2} width="160px"></m-skeleton>
      </div>
      <m-skeleton variant="rect" height="88px"></m-skeleton>
    </div>
  </MobilePage>
);

const MobileEmptyDemo: ComponentType<DemoProps> = ({ locale }) => (
  <MobilePage>
    <m-empty title={c(locale, '还没有收藏', 'No saved items')} description={c(locale, '点按卡片上的书签图标开始收藏。', 'Tap the bookmark on any card to save it.')} icon="inbox">
      <m-button variant="tinted" onClick={() => showToast(c(locale, '已打开发现页', 'Discover opened'))}>{c(locale, '去发现', 'Discover')}</m-button>
    </m-empty>
  </MobilePage>
);

const DesktopButtonStatesDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <Row>
      <d-button variant="primary">{c(locale, '主要操作', 'Primary')}</d-button>
      <d-button variant="tinted">{c(locale, '柔和', 'Tinted')}</d-button>
      <d-button variant="secondary">{c(locale, '次要', 'Secondary')}</d-button>
      <d-button variant="tertiary">{c(locale, '三级', 'Tertiary')}</d-button>
    </Row>
    <Row>
      <d-button variant="danger">{c(locale, '危险', 'Danger')}</d-button>
      <d-button variant="primary" loading>{c(locale, '加载中', 'Loading')}</d-button>
      <d-button variant="primary" disabled>{c(locale, '禁用', 'Disabled')}</d-button>
      <d-button variant="secondary" size="sm">{c(locale, '小号', 'Small')}</d-button>
    </Row>
  </Stack>
);

export const desktopDemosV4: Record<string, ComponentType<DemoProps>> = {
  steps: DesktopStepsDemo,
  breadcrumbs: DesktopBreadcrumbsDemo,
  slider: DesktopSliderDemo,
  'date-picker': DesktopDatePickerDemo,
  upload: DesktopUploadDemo,
  rating: DesktopRatingDemo,
  progress: DesktopProgressDemo,
  'progress:ring': DesktopProgressRingDemo,
  skeleton: DesktopSkeletonDemo,
  'skeleton:card': DesktopSkeletonCardDemo,
  empty: DesktopEmptyDemo,
  statistic: DesktopStatisticDemo,
  'description-list': DesktopDescriptionListDemo,
  timeline: DesktopTimelineDemo,
  popover: DesktopPopoverDemo,
  dropdown: DesktopDropdownDemo,
  tree: DesktopTreeDemo,
  chart: DesktopChartLineDemo,
  'chart:area': DesktopChartAreaDemo,
  'chart:bar': DesktopChartBarDemo,
  'chart:pie': DesktopChartPieDemo,
  'chart:stacked': DesktopChartStackedDemo,
  'chart:scatter': DesktopChartScatterDemo,
  'chart:axes': DesktopChartAxesDemo,
  'chart:states': DesktopChartStatesDemo,
  alert: DesktopAlertDemo,
  'button:states': DesktopButtonStatesDemo,
};

export const mobileDemosV4: Record<string, ComponentType<DemoProps>> = {
  slider: MobileSliderDemo,
  'date-picker': MobileDatePickerDemo,
  progress: MobileProgressDemo,
  skeleton: MobileSkeletonDemo,
  empty: MobileEmptyDemo,
};
