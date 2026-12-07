import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { showToast } from '../lib/feedback';
import { desktopDemosV4, mobileDemosV4 } from './demos-v4';
import { desktopDemosPhase2, mobileDemosPhase2 } from './demos-phase2';

export type DemoPlatform = 'desktop' | 'mobile';

export interface DemoProps {
  locale: 'zh' | 'en';
}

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

/* ------------------------------------------------------------------ desktop */

const sidebarSectionsFor = (locale: string) => [
  {
    title: c(locale, '工作区', 'Workspace'),
    items: [
      { id: 'overview', label: c(locale, '总览', 'Overview'), icon: 'home' },
      { id: 'projects', label: c(locale, '项目', 'Projects'), icon: 'grid', badge: 12 },
      { id: 'datasets', label: c(locale, '数据集', 'Datasets'), icon: 'table' },
      { id: 'pipelines', label: c(locale, '流水线', 'Pipelines'), icon: 'layers' },
    ],
  },
  {
    title: c(locale, '洞察', 'Insights'),
    items: [
      { id: 'activity', label: c(locale, '动态', 'Activity'), icon: 'chart' },
      { id: 'team', label: c(locale, '团队', 'Team'), icon: 'users' },
    ],
  },
  {
    title: c(locale, '设置', 'Settings'),
    items: [{ id: 'settings', label: c(locale, '设置', 'Settings'), icon: 'settings' }],
  },
];

const tableColumnsFor = (locale: string) => [
  { key: 'name', label: c(locale, '项目', 'Project'), width: 200 },
  { key: 'owner', label: c(locale, '负责人', 'Owner'), width: 110 },
  { key: 'status', label: c(locale, '状态', 'Status'), width: 90 },
  { key: 'updated', label: c(locale, '更新时间', 'Updated'), width: 90, align: 'right', mono: true },
];

const tableRowsFor = (locale: string) => [
  { id: 'prj-1042', name: 'Acme Storefront', owner: 'Lin Chen', status: c(locale, '运行中', 'Live'), updated: c(locale, '2 分钟前', '2m ago') },
  { id: 'prj-1038', name: c(locale, '设计令牌', 'Design tokens'), owner: 'Maya Ortiz', status: c(locale, '草稿', 'Draft'), updated: c(locale, '14 分钟前', '14m ago') },
  { id: 'prj-1031', name: c(locale, '分析边缘', 'Analytics edge'), owner: 'Kenji Sato', status: c(locale, '运行中', 'Live'), updated: c(locale, '1 小时前', '1h ago') },
  { id: 'prj-1024', name: c(locale, '文档迁移', 'Docs migration'), owner: 'Ana Silva', status: c(locale, '审核中', 'Review'), updated: c(locale, '3 小时前', '3h ago') },
  { id: 'prj-1019', name: c(locale, '账单门户', 'Billing portal'), owner: 'Lin Chen', status: c(locale, '运行中', 'Live'), updated: c(locale, '1 天前', '1d ago') },
];

const selectOptionsFor = (locale: string) => [
  { value: 'production', label: c(locale, '生产环境', 'Production'), group: c(locale, '环境', 'Environments') },
  { value: 'staging', label: c(locale, '预发布', 'Staging'), group: c(locale, '环境', 'Environments') },
  { value: 'development', label: c(locale, '开发环境', 'Development'), group: c(locale, '环境', 'Environments') },
  { value: 'us-west', label: c(locale, '美国西部', 'US West'), group: c(locale, '区域', 'Regions') },
  { value: 'eu-central', label: c(locale, '欧洲中部', 'EU Central'), group: c(locale, '区域', 'Regions') },
];

function AppSurface({
  title,
  subtitle,
  locale,
  children,
}: {
  title: string;
  subtitle: string;
  locale: string;
  children: ReactNode;
}) {
  return (
    <div className="desk-app-surface">
      <d-toolbar title={title} subtitle={subtitle}>
        <d-search-field slot="search" placeholder={c(locale, '搜索项目', 'Search projects')} shortcut="⌘K"></d-search-field>
        <d-button slot="actions" variant="primary" size="sm">
          {c(locale, '新建', 'New')}
        </d-button>
        <d-avatar slot="avatar" name="Lin Chen" size={28} status="online"></d-avatar>
      </d-toolbar>
      <div className="desk-app-body">{children}</div>
    </div>
  );
}

const DesktopButtonDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <Row>
      <d-button variant="primary" onClick={() => showToast(c(locale, '更改已保存', 'Changes saved'), 'success')}>
        {c(locale, '保存更改', 'Save changes')}
      </d-button>
      <d-button variant="secondary" onClick={() => showToast(c(locale, '已取消编辑', 'Changes discarded'))}>
        {c(locale, '取消', 'Cancel')}
      </d-button>
      <d-button variant="tertiary" onClick={() => showToast(c(locale, '已打开详情面板', 'Details panel opened'))}>
        {c(locale, '查看详情', 'Details')}
      </d-button>
    </Row>
    <Row>
      <d-button variant="primary" size="sm" onClick={() => showToast(c(locale, '已创建草稿项目', 'Draft project created'), 'success')}>
        {c(locale, '新建项目', 'New project')}
      </d-button>
      <d-button variant="danger" size="sm" onClick={() => showToast(c(locale, '项目已移入回收站', 'Project moved to trash'), 'danger')}>
        {c(locale, '删除', 'Delete')}
      </d-button>
      <d-button variant="secondary" size="sm" loading>
        {c(locale, '部署中', 'Deploying')}
      </d-button>
      <d-button variant="secondary" size="sm" disabled>
        {c(locale, '已禁用', 'Disabled')}
      </d-button>
    </Row>
  </Stack>
);

const DesktopInputDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('lin@acme.com');
  const ref = useDetails<HTMLElement>({
    'd-input': (detail) => setValue(String(detail.value ?? '')),
  });
  return (
    <Stack>
      <d-input
        ref={ref}
        label={c(locale, '邮箱', 'Email')}
        value={value}
        hint={c(locale, '仅用于发送收据。', 'Only used for receipts.')}
        clearable
      ></d-input>
      <d-input
        label={c(locale, '工作区地址', 'Workspace URL')}
        value="acme"
        invalid
        hint={c(locale, '该地址已被占用。', 'That address is already taken.')}
      ></d-input>
      <p className="demo-note">{c(locale, `当前值：${value}`, `Current value: ${value}`)}</p>
    </Stack>
  );
};

const DesktopSelectDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('production');
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setValue(String(detail.value ?? '')),
  });
  return (
    <Stack>
      <d-select
        ref={ref}
        label={c(locale, '环境', 'Environment')}
        options={selectOptionsFor(locale)}
        value={value}
      ></d-select>
      <p className="demo-note">
        {c(locale, '方向键移动，Enter 选择，Esc 关闭。', 'Arrow keys move, Enter selects, Esc closes.')}
      </p>
    </Stack>
  );
};

const DesktopSwitchDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [checked, setChecked] = useState(true);
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setChecked(Boolean(detail.checked)),
  });
  return (
    <Stack>
      <d-switch ref={ref} checked={checked} label={c(locale, '部署通知', 'Deployment alerts')}></d-switch>
      <d-switch checked label={c(locale, '每周摘要', 'Weekly digest')}></d-switch>
      <d-switch disabled label={c(locale, '实验功能', 'Experimental features')}></d-switch>
    </Stack>
  );
};

const DesktopCheckboxDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [checked, setChecked] = useState(true);
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setChecked(Boolean(detail.checked)),
  });
  return (
    <Stack>
      <d-checkbox ref={ref} checked={checked} label={c(locale, '包含已归档项目', 'Include archived projects')}></d-checkbox>
      <d-checkbox checked label={c(locale, '同时通知关注者', 'Notify followers as well')}></d-checkbox>
      <d-checkbox disabled label={c(locale, '保留审计记录', 'Keep audit records')}></d-checkbox>
    </Stack>
  );
};

const DesktopRadioDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [plan, setPlan] = useState('pro');
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setPlan(String(detail.value ?? '')) });
  return (
    <Stack>
      <d-radio-group ref={ref} label={c(locale, '计划', 'Plan')}>
        <d-radio name="plan" value="pro" checked={plan === 'pro'} label={c(locale, '专业版', 'Pro')}></d-radio>
        <d-radio name="plan" value="team" checked={plan === 'team'} label={c(locale, '团队版', 'Team')}></d-radio>
        <d-radio name="plan" value="enterprise" checked={plan === 'enterprise'} label={c(locale, '企业版', 'Enterprise')}></d-radio>
      </d-radio-group>
      <p className="demo-note">{c(locale, `当前计划：${plan}`, `Current plan: ${plan}`)}</p>
    </Stack>
  );
};

const DesktopSegmentedDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('week');
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setValue(String(detail.value ?? '')),
  });
  return (
    <Stack>
      <d-segmented
        ref={ref}
        value={value}
        options={[
          { value: 'day', label: c(locale, '日', 'Day') },
          { value: 'week', label: c(locale, '周', 'Week') },
          { value: 'month', label: c(locale, '月', 'Month') },
        ]}
      ></d-segmented>
      <p className="demo-note">
        {c(locale, '当前视图：', 'Active view: ')}
        {value}
      </p>
    </Stack>
  );
};

const DesktopTableDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [keys, setKeys] = useState<Array<string | number>>(['prj-1042', 'prj-1031']);
  const ref = useDetails<HTMLElement>({
    'd-selection-change': (detail) => setKeys((detail.keys as Array<string | number>) ?? []),
    'd-row-menu': (detail) => {
      const row = detail.row as { name?: string } | undefined;
      showToast(c(locale, `行操作：${row?.name ?? ''}`, `Row actions for ${row?.name ?? 'row'}`));
    },
  });
  return (
    <AppSurface title={c(locale, '项目', 'Projects')} subtitle={c(locale, '24 个活跃项目', '24 active projects')} locale={locale}>
      <d-table
        ref={ref}
        selectable
        resizable
        columns={tableColumnsFor(locale)}
        rows={tableRowsFor(locale)}
        selectedKeys={keys}
        data-testid="table-demo"
        clear-label={c(locale, '清除', 'Clear')}
        count-suffix={c(locale, '项已选', 'selected')}
        empty-title={c(locale, '没有匹配的项目', 'No results')}
        empty-hint={c(locale, '试试调整搜索或筛选条件。', 'Try adjusting your search or filters.')}
      >
        <d-button slot="batch" size="sm" variant="secondary" onClick={() => showToast(c(locale, `已归档 ${keys.length} 个项目`, `Archived ${keys.length} projects`), 'success')}>
          {c(locale, '归档', 'Archive')}
        </d-button>
        <d-button slot="batch" size="sm" variant="tertiary" onClick={() => showToast(c(locale, `已导出 ${keys.length} 个项目`, `Exported ${keys.length} projects`))}>
          {c(locale, '导出', 'Export')}
        </d-button>
      </d-table>
    </AppSurface>
  );
};


type TableRichRow = {
  id: string;
  name: string;
  owner: string;
  status: 'live' | 'draft' | 'review';
  amount: number;
  updated: string;
  note: string;
  children?: TableRichRow[];
};

const tableStatusLabel = (locale: string, status: TableRichRow['status']): string =>
  status === 'live' ? c(locale, '运行中', 'Live') : status === 'draft' ? c(locale, '草稿', 'Draft') : c(locale, '审核中', 'Review');

const tableRichRowsFor = (locale: string): TableRichRow[] =>
  Array.from({ length: 12 }).map((_, index) => ({
    id: `rich-${index + 1}`,
    name: `${c(locale, '项目', 'Project')} ${String(index + 1).padStart(2, '0')}`,
    owner: ['Lin Chen', 'Maya Ortiz', 'Kenji Sato', 'Ana Silva'][index % 4],
    status: (index % 3 === 0 ? 'live' : index % 3 === 1 ? 'draft' : 'review') as TableRichRow['status'],
    amount: (index + 1) * 1280,
    updated: c(locale, `${(index % 6) + 1} 小时前`, `${(index % 6) + 1}h ago`),
    note: c(locale, `第 ${index + 1} 条备注，用于展示省略与编辑。`, `Note ${index + 1} for ellipsis and editing.`),
  }));

const tableTreeRowsFor = (locale: string): TableRichRow[] => [
  {
    id: 'tree-1',
    name: c(locale, '设计系统', 'Design system'),
    owner: 'Maya Ortiz',
    status: 'live',
    amount: 12800,
    updated: c(locale, '2 分钟前', '2m ago'),
    note: c(locale, '包含设计与文档两个子项目。', 'Contains design and docs sub-projects.'),
    children: [
      { id: 'tree-1-1', name: c(locale, '令牌', 'Tokens'), owner: 'Lin Chen', status: 'draft', amount: 3600, updated: c(locale, '1 小时前', '1h ago'), note: c(locale, '颜色与间距令牌。', 'Color and spacing tokens.') },
      { id: 'tree-1-2', name: c(locale, '文档站', 'Docs site'), owner: 'Ana Silva', status: 'review', amount: 5200, updated: c(locale, '3 小时前', '3h ago'), note: c(locale, '组件文档与示例。', 'Component docs and examples.') },
    ],
  },
  {
    id: 'tree-2',
    name: c(locale, '数据平台', 'Data platform'),
    owner: 'Kenji Sato',
    status: 'live',
    amount: 21400,
    updated: c(locale, '昨天', 'Yesterday'),
    note: c(locale, '查询与同步子任务。', 'Query and sync sub-tasks.'),
    children: [
      { id: 'tree-2-1', name: c(locale, '查询网关', 'Query gateway'), owner: 'Lin Chen', status: 'live', amount: 9600, updated: c(locale, '2 天前', '2d ago'), note: c(locale, '只读查询入口。', 'Read-only query entry.') },
    ],
  },
  {
    id: 'tree-3',
    name: c(locale, '账单门户', 'Billing portal'),
    owner: 'Ana Silva',
    status: 'draft',
    amount: 7400,
    updated: c(locale, '3 天前', '3d ago'),
    note: c(locale, '按月结算视图。', 'Monthly settlement views.'),
  },
];

const richTableColumns = (locale: string, withControlledFilter = false) => [
  { key: 'name', label: c(locale, '项目', 'Project'), width: 200, sortable: true, fixed: 'left' as const, ellipsis: true, editable: true },
  { key: 'owner', label: c(locale, '负责人', 'Owner'), width: 120, sortable: true },
  {
    key: 'status',
    label: c(locale, '状态', 'Status'),
    width: 120,
    sortable: true,
    filter: [
      { label: c(locale, '运行中', 'Live'), value: 'live' },
      { label: c(locale, '草稿', 'Draft'), value: 'draft' },
      { label: c(locale, '审核中', 'Review'), value: 'review' },
    ],
    filterMultiple: true,
    ...(withControlledFilter ? { filteredValue: [] as string[] } : {}),
    render: (value: unknown) => tableStatusLabel(locale, value as TableRichRow['status']),
  },
  { key: 'amount', label: c(locale, '金额', 'Amount'), width: 120, align: 'right' as const, mono: true, sortable: true, render: (value: unknown) => `$${Number(value).toLocaleString()}` },
  { key: 'updated', label: c(locale, '更新时间', 'Updated'), width: 120, align: 'right' as const, mono: true },
  { key: 'note', label: c(locale, '备注', 'Note'), width: 220, ellipsis: true, editable: true },
];

const DesktopTableSortFilterDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [columns, setColumns] = useState(() => richTableColumns(locale, true));
  const [sorts, setSorts] = useState<Array<{ key: string; direction: 'asc' | 'desc' }>>([]);
  const [filter, setFilter] = useState<string[]>([]);
  const ref = useDetails<HTMLElement>({
    'd-sort': (detail) => setSorts((detail.sorts as Array<{ key: string; direction: 'asc' | 'desc' }>) ?? []),
    'd-filter': (detail) => {
      const values = (detail.values as string[]) ?? [];
      setFilter(values);
      setColumns((current) => current.map((column) => (column.key === detail.key ? { ...column, filteredValue: values } : column)));
    },
  });
  return (
    <Stack>
      <d-table
        ref={ref}
        data-testid="table-sort-filter"
        columns={columns}
        rows={tableRichRowsFor(locale)}
        sort-mode="multiple"
        searchable
        search-placeholder={c(locale, '搜索项目', 'Search projects')}
        paginated
        page-size={5}
        summary={{ amount: '$99,840' }}
        summary-label={c(locale, '当前页合计', 'Page total')}
      ></d-table>
      <p className="demo-note">
        {c(locale, '点击列头可多列排序；状态筛选为受控模式。', 'Column headers sort across multiple keys; the status filter is controlled.')}
      </p>
      <p className="demo-note" data-testid="table-state-note">
        {c(locale, `排序 ${sorts.length} 列`, `Sorted by ${sorts.length} columns`)} · {c(locale, `筛选 ${filter.length} 项`, `${filter.length} filter values`)}
      </p>
    </Stack>
  );
};

const DesktopTableFixedDemo: ComponentType<DemoProps> = ({ locale }) => {
  const columns = [
    { key: 'name', label: c(locale, '项目', 'Project'), width: 240, fixed: 'left' as const },
    { key: 'owner', label: c(locale, '负责人', 'Owner'), width: 200 },
    { key: 'status', label: c(locale, '状态', 'Status'), width: 160 },
    { key: 'amount', label: c(locale, '金额', 'Amount'), width: 160, align: 'right' as const },
    { key: 'note', label: c(locale, '备注', 'Note'), width: 220, ellipsis: true },
    { key: 'updated', label: c(locale, '更新时间', 'Updated'), width: 220, fixed: 'right' as const },
  ];
  return (
    <Stack>
      <d-table
        data-testid="table-fixed"
        columns={columns}
        rows={tableRichRowsFor(locale)}
        height={260}
        caption={c(locale, '固定首列与末列，横向滚动查看中间列', 'First and last columns stay fixed while the middle scrolls')}
      ></d-table>
    </Stack>
  );
};

const DesktopTableTreeDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [expanded, setExpanded] = useState<string[]>(['tree-1']);
  const ref = useDetails<HTMLElement>({
    'd-expand': (detail) => setExpanded((detail.expandedKeys as string[]) ?? []),
  });
  return (
    <Stack>
      <d-table
        ref={ref}
        data-testid="table-tree-expand"
        columns={richTableColumns(locale).filter((column) => ['name', 'owner', 'status', 'amount'].includes(column.key))}
        rows={tableTreeRowsFor(locale)}
        expandable
        expandedRowKeys={expanded}
        expandRender={(row: TableRichRow) => row.note}
      ></d-table>
      <p className="demo-note">
        {c(locale, '箭头展开树形子行，右侧按钮展开详情行；也可用方向键操作。', 'Arrows expand tree children; the row toggle reveals detail rows. Arrow keys also work.')}
      </p>
    </Stack>
  );
};

const DesktopTableExpandableDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [expanded, setExpanded] = useState<string[]>(['tree-1']);
  const [lastEvent, setLastEvent] = useState('');
  const ref = useDetails<HTMLElement>({
    'd-expand': (detail) => {
      setExpanded((detail.expandedKeys as string[]) ?? []);
      setLastEvent(c(locale, `${detail.expanded ? '展开' : '收起'} ${detail.key}`, `${detail.expanded ? 'Expanded' : 'Collapsed'} ${detail.key}`));
    },
    'd-expand-all': (detail) => {
      setExpanded((detail.expandedKeys as string[]) ?? []);
      setLastEvent(
        detail.expanded
          ? c(locale, '已展开当前页全部详情', 'Expanded all details on this page')
          : c(locale, '已收起全部详情', 'Collapsed all details'),
      );
    },
  });
  const rows = tableTreeRowsFor(locale);
  return (
    <Stack>
      <d-table
        ref={ref}
        data-testid="table-expandable"
        columns={richTableColumns(locale).filter((column) => ['name', 'owner', 'status', 'amount'].includes(column.key))}
        rows={rows}
        selectable
        expandable
        expandColumn
        expandActions
        expandedRowKeys={expanded}
        rowExpandable={(row: TableRichRow) => row.id !== 'tree-3'}
        expandIconRender={(_row: TableRichRow, open: boolean) => (open ? '−' : '+')}
        expandRender={(row: TableRichRow) =>
          c(
            locale,
            `负责人 ${row.owner} · 金额 $${row.amount.toLocaleString()}。${row.note}`,
            `Owner ${row.owner} · Amount $${row.amount.toLocaleString()}. ${row.note}`,
          )
        }
      ></d-table>
      <p className="demo-note" data-testid="table-expand-note">
        {lastEvent ||
          c(
            locale,
            '图标列可自定义，受控展开，末行没有详情因此禁用；选择列、固定列与树形子行可同时使用。按 Tab 可聚焦展开按钮。',
            'The icon column is customizable and expansion is controlled. The last row has no details and is disabled. Selection, fixed columns and tree children coexist; Tab reaches the expand buttons.',
          )}
      </p>
    </Stack>
  );
};

const DesktopTableEditableDemo: ComponentType<DemoProps> = ({ locale }) => {  const [rows, setRows] = useState(() => tableRichRowsFor(locale).slice(0, 5));
  const [lastEdit, setLastEdit] = useState('');
  const ref = useDetails<HTMLElement>({
    'd-cell-edit': (detail) => {
      setRows((current) => current.map((row) => (row.id === detail.key ? { ...row, [String(detail.column)]: detail.value } : row)));
      setLastEdit(`${detail.key} · ${detail.column} = ${detail.value}`);
      showToast(c(locale, '单元格已更新', 'Cell updated'), 'success');
    },
  });
  return (
    <Stack>
      <d-table
        ref={ref}
        data-testid="table-editable"
        columns={richTableColumns(locale).filter((column) => ['name', 'owner', 'amount', 'note'].includes(column.key))}
        rows={rows}
        editable
      ></d-table>
      <p className="demo-note" data-testid="table-edit-note">
        {lastEdit || c(locale, '双击单元格编辑，Enter 保存，Esc 取消。', 'Double-click a cell to edit; Enter saves and Esc cancels.')}
      </p>
    </Stack>
  );
};

const virtualRows = (locale: string): TableRichRow[] =>
  Array.from({ length: 2000 }).map((_, index) => ({
    id: `virtual-${index + 1}`,
    name: `${c(locale, '记录', 'Record')} ${index + 1}`,
    owner: ['Lin Chen', 'Maya Ortiz', 'Kenji Sato', 'Ana Silva'][index % 4],
    status: (index % 3 === 0 ? 'live' : index % 3 === 1 ? 'draft' : 'review') as TableRichRow['status'],
    amount: (index + 1) * 17,
    updated: c(locale, `${(index % 24) + 1} 小时前`, `${(index % 24) + 1}h ago`),
    note: c(locale, '虚拟滚动行', 'Virtual row'),
  }));

const DesktopTableVirtualDemo: ComponentType<DemoProps> = ({ locale }) => {
  const rows = useMemo(() => virtualRows(locale), [locale]);
  const columns = useMemo(
    () => [
      { key: 'name', label: c(locale, '记录', 'Record'), width: 220, fixed: 'left' as const },
      { key: 'owner', label: c(locale, '负责人', 'Owner'), width: 180 },
      { key: 'status', label: c(locale, '状态', 'Status'), width: 140, render: (value: unknown) => tableStatusLabel(locale, value as TableRichRow['status']) },
      { key: 'amount', label: c(locale, '金额', 'Amount'), width: 140, align: 'right' as const, mono: true },
      { key: 'note', label: c(locale, '备注', 'Note'), width: 320 },
    ],
    [locale],
  );
  return (
    <Stack>
      <d-table
        data-testid="table-virtual"
        columns={columns}
        rows={rows}
        virtual
        row-height={44}
        height={360}
        caption={c(locale, '2000 行虚拟滚动，只渲染可视窗口', '2,000 rows with virtual scrolling; only the visible window renders')}
      ></d-table>
    </Stack>
  );
};

const DesktopTableRemoteDemo: ComponentType<DemoProps> = ({ locale }) => {
  const master = useMemo(() => tableRichRowsFor(locale).concat(tableRichRowsFor(locale), tableRichRowsFor(locale), tableRichRowsFor(locale)).slice(0, 47), [locale]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const ref = useDetails<HTMLElement>({
    'd-page-change': (detail) => {
      setPage(Number(detail.page));
      setPageSize(Number(detail.pageSize));
      setLoading(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setLoading(false), 180);
    },
  });
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const rows = master.slice((page - 1) * pageSize, page * pageSize);
  return (
    <Stack>
      <d-table
        ref={ref}
        data-testid="table-remote"
        columns={richTableColumns(locale).filter((column) => ['name', 'owner', 'status', 'amount'].includes(column.key))}
        rows={rows}
        loading={loading}
        selectable
        preserveSelectedRowKeys
        pagination={{ current: page, pageSize, total: master.length, remote: true, showSizeChanger: true, pageSizes: [5, 10] }}
      ></d-table>
      <p className="demo-note">
        {c(locale, '分页由外部数据驱动，翻页时显示加载骨架；勾选会跨页保留。', 'Pagination is driven by external data and shows a loading skeleton; selections persist across pages.')}
      </p>
    </Stack>
  );
};

const DesktopTableColumnsDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [hidden, setHidden] = useState<string[]>([]);
  const [order, setOrder] = useState<string[]>([]);
  const ref = useDetails<HTMLElement>({
    'd-column-change': (detail) => {
      setHidden((detail.hiddenKeys as string[]) ?? []);
      setOrder((detail.order as string[]) ?? []);
    },
    'd-column-order': (detail) => setOrder((detail.order as string[]) ?? []),
  });
  return (
    <Stack>
      <d-table
        ref={ref}
        data-testid="table-columns"
        columns={richTableColumns(locale)}
        rows={tableRichRowsFor(locale).slice(0, 6)}
        column-panel
        column-draggable
        searchable
        hiddenColumnKeys={hidden}
        columnOrder={order}
        caption={c(locale, '列显示面板与拖动排序', 'Column visibility panel and drag ordering')}
      ></d-table>
      <p className="demo-note">
        {c(locale, '右上角“Columns”可显示/隐藏并上下移动列，也可直接拖动列头。', 'Use “Columns” to show, hide or reorder columns, or drag the headers directly.')}
      </p>
    </Stack>
  );
};

const DesktopTableGroupedDemo: ComponentType<DemoProps> = ({ locale }) => {
  const columns = [
    { key: 'name', label: c(locale, '项目', 'Project'), width: 220, sortable: true },
    { key: 'owner', label: c(locale, '负责人', 'Owner'), width: 160 },
    {
      key: 'delivery',
      label: c(locale, '交付', 'Delivery'),
      children: [
        {
          key: 'status',
          label: c(locale, '状态', 'Status'),
          width: 150,
          render: (value: unknown) => tableStatusLabel(locale, value as TableRichRow['status']),
        },
        { key: 'amount', label: c(locale, '金额', 'Amount'), width: 150, align: 'right' as const, mono: true, render: (value: unknown) => `$${Number(value).toLocaleString()}` },
      ],
    },
    { key: 'updated', label: c(locale, '更新时间', 'Updated'), width: 150, align: 'right' as const },
  ];
  return (
    <Stack>
      <d-table
        data-testid="table-grouped"
        columns={columns}
        rows={tableRichRowsFor(locale).slice(0, 6)}
        bordered
        caption={c(locale, '两级表头分组', 'Two-level grouped header')}
      ></d-table>
    </Stack>
  );
};

const DesktopTableStatesDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <p className="demo-note">{c(locale, '加载骨架', 'Loading skeleton')}</p>
    <d-table data-testid="table-loading" loading columns={richTableColumns(locale).slice(0, 4)} rows={[]}></d-table>
    <p className="demo-note">{c(locale, '空状态插槽', 'Empty slot')}</p>
    <d-table data-testid="table-empty" columns={richTableColumns(locale).slice(0, 4)} rows={[]} empty-title={c(locale, '暂无项目', 'No projects yet')} empty-hint={c(locale, '新建项目后会显示在这里。', 'New projects will appear here.')}>
      <div slot="empty" className="demo-note">
        {c(locale, '自定义空状态内容', 'Custom empty content')}
      </div>
    </d-table>
    <p className="demo-note">{c(locale, '尺寸、边框与斑马纹', 'Size, borders and zebra rows')}</p>
    <d-table data-testid="table-styled" bordered striped size="lg" columns={richTableColumns(locale).slice(0, 4)} rows={tableRichRowsFor(locale).slice(0, 4)}></d-table>
    <p className="demo-note">{c(locale, '单选行', 'Radio row selection')}</p>
    <d-table data-testid="table-radio" selectionType="radio" columns={richTableColumns(locale).slice(0, 3)} rows={tableRichRowsFor(locale).slice(0, 3)}></d-table>
  </Stack>
);

const DesktopDialogDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({ 'd-close': () => setOpen(false) });
  return (
    <>
      <d-button variant="danger" onClick={() => setOpen(true)}>
        {c(locale, '删除项目…', 'Delete project…')}
      </d-button>
      <d-dialog
        ref={ref}
        open={open}
        title={c(locale, '删除项目？', 'Delete project?')}
        description={c(locale, '此操作无法撤销。', 'This action cannot be undone.')}
        data-testid="dialog-demo"
      >
        <p className="demo-copy">
          {c(
            locale,
            '所有部署、分析和访问密钥将被永久移除。团队成员将立即失去访问权限。',
            'All deployments, analytics and access keys will be permanently removed. Team members lose access immediately.',
          )}
        </p>
        <d-button slot="footer" variant="secondary" onClick={() => setOpen(false)}>
          {c(locale, '取消', 'Cancel')}
        </d-button>
        <d-button
          slot="footer"
          variant="danger"
          onClick={() => {
            setOpen(false);
            showToast(c(locale, '项目已删除', 'Project deleted'), 'danger');
          }}
        >
          {c(locale, '删除', 'Delete')}
        </d-button>
      </d-dialog>
    </>
  );
};

const DesktopSheetDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({ 'd-close': () => setOpen(false) });
  return (
    <>
      <d-button variant="secondary" onClick={() => setOpen(true)}>
        {c(locale, '打开筛选器', 'Open filters')}
      </d-button>
      <d-sheet ref={ref} open={open} title={c(locale, '筛选器', 'Filters')}>
        <Stack>
          <d-select
            label={c(locale, '状态', 'Status')}
            options={[
              { value: 'live', label: c(locale, '运行中', 'Live') },
              { value: 'draft', label: c(locale, '草稿', 'Draft') },
              { value: 'review', label: c(locale, '审核中', 'In review') },
            ]}
            value="live"
          ></d-select>
          <d-checkbox checked label={c(locale, '仅显示我负责的项目', 'Only projects I own')}></d-checkbox>
          <d-checkbox label={c(locale, '包含已归档', 'Include archived')}></d-checkbox>
        </Stack>
        <d-button slot="footer" variant="primary" block onClick={() => setOpen(false)}>
          {c(locale, '应用筛选', 'Apply filters')}
        </d-button>
      </d-sheet>
    </>
  );
};

interface ToastElement extends HTMLElement {
  push(message: string, options?: { tone?: 'neutral' | 'success' | 'danger'; duration?: number }): number;
}

const DesktopToastDemo: ComponentType<DemoProps> = ({ locale }) => {
  const stack = useRef<ToastElement>(null);
  return (
    <Stack>
      <Row>
        <d-button variant="secondary" onClick={() => stack.current?.push(c(locale, '已复制链接', 'Link copied'))}>
          {c(locale, '普通提示', 'Neutral toast')}
        </d-button>
        <d-button
          variant="primary"
          onClick={() => stack.current?.push(c(locale, '更改已保存', 'Changes saved'), { tone: 'success' })}
        >
          {c(locale, '成功提示', 'Success toast')}
        </d-button>
        <d-button
          variant="danger"
          onClick={() => stack.current?.push(c(locale, '无法连接到服务器', 'Could not reach the server'), { tone: 'danger' })}
        >
          {c(locale, '错误提示', 'Danger toast')}
        </d-button>
      </Row>
      <d-toast-stack ref={stack}></d-toast-stack>
    </Stack>
  );
};

const DesktopTooltipDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Row>
    <d-tooltip content={c(locale, '复制链接', 'Copy link')}>
      <d-button variant="secondary" size="sm">
        {c(locale, '复制', 'Copy')}
      </d-button>
    </d-tooltip>
    <d-tooltip content={c(locale, '在命令面板中搜索', 'Search in the command palette')}>
      <d-button variant="tertiary" size="sm">
        {c(locale, '搜索', 'Search')}
      </d-button>
    </d-tooltip>
  </Row>
);

const DesktopTabsDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('all');
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setValue(String(detail.value ?? '')),
  });
  return (
    <Stack>
      <d-tabs
        ref={ref}
        value={value}
        items={[
          { id: 'all', label: c(locale, '全部', 'All'), count: 24 },
          { id: 'open', label: c(locale, '进行中', 'Open'), count: 3 },
          { id: 'closed', label: c(locale, '已完成', 'Closed'), count: 21 },
        ]}
      ></d-tabs>
      <p className="demo-note">
        {c(locale, '正在查看：', 'Viewing: ')}
        {value}
      </p>
    </Stack>
  );
};

const DesktopPaginationDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [page, setPage] = useState(4);
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setPage(Number(detail.page ?? 1)),
  });
  return (
    <Stack>
      <p className="demo-note">
        {c(locale, `第 ${page} 页，共 12 页`, `Page ${page} of 12`)}
      </p>
      <d-pagination ref={ref} total={12} value={page}></d-pagination>
    </Stack>
  );
};

const DesktopBadgeDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <Row>
      <d-badge tone="success" dot>
        {c(locale, '运行中', 'Active')}
      </d-badge>
      <d-badge tone="info">{c(locale, '审核中', 'In review')}</d-badge>
      <d-badge tone="warning">{c(locale, '待处理', 'Pending')}</d-badge>
      <d-badge tone="danger">{c(locale, '已阻止', 'Blocked')}</d-badge>
      <d-badge tone="neutral">{c(locale, '草稿', 'Draft')}</d-badge>
    </Row>
    <Row>
      <d-badge tone="violet">{c(locale, '设计', 'Design')}</d-badge>
      <d-badge tone="mint">{c(locale, '已同步', 'Synced')}</d-badge>
      <d-badge tone="sky">{c(locale, '数据', 'Data')}</d-badge>
      <d-badge tone="lemon">{c(locale, '置顶', 'Pinned')}</d-badge>
      <d-badge tone="pink">{c(locale, '实验', 'Beta')}</d-badge>
    </Row>
    <Row>
      <d-badge tone="violet" variant="solid">
        {c(locale, '已发布', 'Published')}
      </d-badge>
      <d-badge tone="sky" variant="solid">
        {c(locale, '预览', 'Preview')}
      </d-badge>
      <d-badge tone="pink" variant="solid">
        {c(locale, '实验', 'Beta')}
      </d-badge>
      <d-badge tone="neutral" variant="outline">
        {c(locale, '归档', 'Archived')}
      </d-badge>
    </Row>
  </Stack>
);

const DesktopAvatarDemo: ComponentType<DemoProps> = () => (
  <Stack>
    <Row>
      <d-avatar name="Lin Chen" size={56} status="online"></d-avatar>
      <d-avatar name="Maya Ortiz" size={44} status="away"></d-avatar>
      <d-avatar name="Kenji Sato" size={32} status="busy"></d-avatar>
      <d-avatar name="Ana Silva" size={28}></d-avatar>
      <d-avatar name="Noah Williams" size={32} shape="square"></d-avatar>
    </Row>
    <p className="demo-note">Lin Chen · Maya Ortiz · Kenji Sato</p>
  </Stack>
);

const DesktopSearchFieldDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [query, setQuery] = useState('');
  const ref = useDetails<HTMLElement>({
    'd-search': (detail) => setQuery(String(detail.value ?? '')),
  });
  return (
    <Stack>
      <div className="demo-toolbar-line">
        <d-search-field
          ref={ref}
          placeholder={c(locale, '搜索项目', 'Search projects')}
          shortcut="⌘K"
        ></d-search-field>
        <d-button variant="primary" size="sm">
          {c(locale, '新建', 'New')}
        </d-button>
      </div>
      <p className="demo-note">
        {query ? c(locale, `正在搜索“${query}”`, `Searching “${query}”`) : c(locale, '输入以筛选，或按 ⌘K。', 'Type to filter, or press ⌘K.')}
      </p>
    </Stack>
  );
};

const commandItemsFor = (locale: string) => [
  { id: 'go-projects', label: c(locale, '前往项目', 'Go to Projects'), description: c(locale, '打开项目工作区', 'Open the project workspace'), group: c(locale, '导航', 'Navigate'), shortcut: 'G P', keywords: 'projects workspace 项目 工作区' },
  { id: 'go-datasets', label: c(locale, '前往数据集', 'Go to Datasets'), description: c(locale, '浏览已连接的数据集', 'Browse connected datasets'), group: c(locale, '导航', 'Navigate'), shortcut: 'G D', keywords: 'datasets data 数据集' },
  { id: 'new-project', label: c(locale, '新建项目', 'New project'), description: c(locale, '创建一个空项目', 'Create an empty project'), group: c(locale, '操作', 'Actions'), shortcut: '⌘N', keywords: 'create new 新建' },
  { id: 'invite', label: c(locale, '邀请成员', 'Invite teammate'), description: c(locale, '发送邮件邀请', 'Send an email invitation'), group: c(locale, '操作', 'Actions'), keywords: 'invite team member 邀请 成员' },
  { id: 'theme', label: c(locale, '切换主题', 'Toggle theme'), description: c(locale, '在浅色与深色之间切换', 'Switch between light and dark'), group: c(locale, '设置', 'Settings'), shortcut: '⌥T', keywords: 'theme dark light 主题' },
  { id: 'settings', label: c(locale, '打开设置', 'Open settings'), description: c(locale, '工作区偏好设置', 'Workspace preferences'), group: c(locale, '设置', 'Settings'), keywords: 'settings preferences 设置' },
];

const DesktopCommandPaletteDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(true);
  const ref = useDetails<HTMLElement>({
    'd-close': () => setOpen(false),
    'd-command': (detail) => {
      const item = detail.item as { label?: string } | undefined;
      showToast(c(locale, `已执行：${item?.label ?? ''}`, `Ran: ${item?.label ?? ''}`), 'success');
    },
  });
  return (
    <>
      <AppSurface title={c(locale, '项目', 'Projects')} subtitle={c(locale, '24 个活跃项目', '24 active projects')} locale={locale}>
        <div className="demo-ghost-list">
          {tableRowsFor(locale).slice(0, 4).map((row) => (
            <div className="demo-ghost-row" key={row.id}>
              <span>{row.name}</span>
              <span>{row.owner}</span>
              <span>{row.status}</span>
            </div>
          ))}
        </div>
      </AppSurface>
      <div className="demo-floating-trigger">
        <d-button variant="secondary" size="sm" onClick={() => setOpen(true)}>
          ⌘K
        </d-button>
      </div>
      <d-command-palette
        ref={ref}
        open={open}
        items={commandItemsFor(locale)}
        placeholder={c(locale, '搜索组件、命令和设置', 'Search components, commands, and settings')}
        empty-text={c(locale, '没有匹配的命令', 'No matching commands')}
        recent-label={c(locale, '最近使用', 'Recent')}
        data-testid="command-palette-demo"
      ></d-command-palette>
    </>
  );
};

const contextItemsFor = (locale: string) => [
  { id: 'open', label: c(locale, '打开项目', 'Open project'), shortcut: '↵' },
  { id: 'duplicate', label: c(locale, '创建副本', 'Duplicate'), shortcut: '⌘D' },
  { id: 'rename', label: c(locale, '重命名…', 'Rename…'), shortcut: 'F2' },
  { separator: true },
  { id: 'archive', label: c(locale, '归档', 'Archive') },
  { id: 'delete', label: c(locale, '删除项目', 'Delete project'), danger: true, shortcut: '⌫' },
];

const DesktopContextMenuDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({
    'd-close': () => setOpen(false),
    'd-select': (detail) => {
      setOpen(false);
      if (detail.id === 'delete') showToast(c(locale, '项目已删除', 'Project deleted'), 'danger');
      else showToast(c(locale, `已选择：${String(detail.id)}`, `Selected: ${String(detail.id)}`));
    },
  });
  return (
    <>
      <Stack>
        <Row>
          <d-button variant="secondary" onClick={() => setOpen(true)} data-testid="context-menu-trigger">
            {c(locale, '行操作', 'Row actions')}
          </d-button>
        </Row>
        <p className="demo-note">
          {c(locale, '打开后使用方向键移动，Enter 选择，Esc 关闭。', 'Use arrows to move, Enter to choose, Esc to close.')}
        </p>
      </Stack>
      <d-context-menu ref={ref} open={open} x={560} y={240} items={contextItemsFor(locale)}></d-context-menu>
    </>
  );
};

const DesktopSidebarDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [selected, setSelected] = useState('projects');
  const [collapsed, setCollapsed] = useState(false);
  const ref = useDetails<HTMLElement>({
    'd-navigate': (detail) => setSelected(String(detail.id ?? '')),
    'd-collapse': (detail) => setCollapsed(Boolean(detail.collapsed)),
  });
  return (
    <div className="desk-sidebar-stage">
      <d-sidebar ref={ref} sections={sidebarSectionsFor(locale)} selected={selected} collapsed={collapsed}>
        <svg slot="brand" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
          <path d="M12 3 3.5 8v8L12 21l8.5-5V8z"></path>
          <path d="M12 12v9M3.5 8 12 12l8.5-4"></path>
        </svg>
        <span slot="brand-text">Acme</span>
      </d-sidebar>
      <div className="desk-sidebar-content">
        <span className="demo-eyebrow">{c(locale, '当前分区', 'Active section')}</span>
        <h2>{selected}</h2>
        <p>
          {c(
            locale,
            '248px 分组导航，选中项左侧有 2px 强调条。折叠后保留 72px 图标栏。',
            '248px grouped navigation with a 2px accent indicator. Collapses to a 72px icon rail.',
          )}
        </p>
        <div className="demo-skeleton-lines" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

const DesktopToolbarDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [status, setStatus] = useState('');
  return (
    <div className="desk-toolbar-stage">
      <d-toolbar title={c(locale, '项目', 'Projects')} subtitle={c(locale, '24 个活跃项目', '24 active projects')}>
        <d-search-field slot="search" placeholder={c(locale, '搜索项目', 'Search projects')} shortcut="⌘K"></d-search-field>
        <d-button slot="actions" variant="secondary" size="sm" onClick={() => setStatus(c(locale, '已展开筛选条件', 'Filters expanded'))}>
          {c(locale, '筛选', 'Filter')}
        </d-button>
        <d-button slot="actions" variant="primary" size="sm" onClick={() => setStatus(c(locale, '已创建新项目', 'New project created'))}>
          {c(locale, '新建', 'New')}
        </d-button>
        <d-avatar slot="avatar" name="Lin Chen" size={28} status="online"></d-avatar>
      </d-toolbar>
      <div className="desk-toolbar-body">
        <div className="demo-metric">
          <span>{c(locale, '运行中', 'Live')}</span>
          <strong>18</strong>
        </div>
        <div className="demo-metric">
          <span>{c(locale, '审核中', 'In review')}</span>
          <strong>4</strong>
        </div>
        <div className="demo-metric">
          <span>{c(locale, '草稿', 'Draft')}</span>
          <strong>2</strong>
        </div>
        {status ? <p className="demo-note">{status}</p> : null}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------- mobile */

function MobilePage({ children }: { children: ReactNode }) {
  return <div className="m-page">{children}</div>;
}

const MobileButtonDemo: ComponentType<DemoProps> = ({ locale }) => (
  <MobilePage>
    <div className="m-stack">
      <m-button variant="primary" block onClick={() => showToast(c(locale, '已继续', 'Continued'), 'success')}>
        {c(locale, '继续', 'Continue')}
      </m-button>
      <m-button variant="tinted" block onClick={() => showToast(c(locale, '正在跳转 Apple 登录', 'Opening Apple sign-in'))}>
        {c(locale, '使用 Apple 登录', 'Sign in with Apple')}
      </m-button>
      <m-button variant="gray" block onClick={() => showToast(c(locale, '已跳过此步骤', 'Step skipped'))}>
        {c(locale, '稍后再说', 'Not now')}
      </m-button>
      <m-button variant="plain" onClick={() => showToast(c(locale, '已打开帮助中心', 'Help center opened'))}>{c(locale, '了解更多', 'Learn more')}</m-button>
      <m-button variant="danger" block onClick={() => showToast(c(locale, '删除账户需要二次确认', 'Account deletion needs confirmation'), 'danger')}>
        {c(locale, '删除账户', 'Delete account')}
      </m-button>
      <m-button variant="primary" block loading>
        {c(locale, '提交中', 'Submitting')}
      </m-button>
    </div>
  </MobilePage>
);

const MobileInputDemo: ComponentType<DemoProps> = ({ locale }) => (
  <MobilePage>
    <m-list-section header={c(locale, '账户信息', 'Account')}>
      <m-input inset label={c(locale, '邮箱', 'Email')} value="lin@acme.com" clearable></m-input>
      <m-input
        inset
        label={c(locale, '用户名', 'Username')}
        value="lin chen"
        invalid
        hint={c(locale, '只能包含字母、数字和短横线。', 'Use letters, numbers and dashes only.')}
      ></m-input>
      <m-input inset label={c(locale, '密码', 'Password')} type="password" value="password"></m-input>
    </m-list-section>
    <p className="demo-note">
      {c(locale, '字段是 44pt 的内嵌分组行；聚焦时只在字段内侧出现 2px 强调色。', 'Fields are 44pt inset grouped rows; focus adds a 2px accent ring inside the field only.')}
    </p>
  </MobilePage>
);

const MobileSwitchDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(false);
  const ref = useDetails<HTMLElement>({
    'm-change': (detail) => setWifi(Boolean(detail.checked)),
  });
  const bluetoothRef = useDetails<HTMLElement>({
    'm-change': (detail) => setBluetooth(Boolean(detail.checked)),
  });
  return (
    <MobilePage>
      <m-list-section
        header={c(locale, '连接', 'Connectivity')}
        footer={c(locale, '开关的可视高度是 31pt，命中区高 44pt。', 'The switch is 31pt tall with a 44pt hit area.')}
      >
        <m-list-cell title={c(locale, '无线局域网', 'Wi-Fi')} value={wifi ? 'Acme Office' : c(locale, '关闭', 'Off')}>
          <m-switch slot="trailing" ref={ref} checked={wifi} label={c(locale, '无线局域网', 'Wi-Fi')}></m-switch>
        </m-list-cell>
        <m-list-cell title={c(locale, '蓝牙', 'Bluetooth')} value={bluetooth ? c(locale, '开启', 'On') : c(locale, '关闭', 'Off')}>
          <m-switch slot="trailing" ref={bluetoothRef} checked={bluetooth} label={c(locale, '蓝牙', 'Bluetooth')}></m-switch>
        </m-list-cell>
        <m-list-cell title={c(locale, '飞行模式', 'Airplane Mode')}>
          <m-switch slot="trailing" disabled label={c(locale, '飞行模式', 'Airplane Mode')}></m-switch>
        </m-list-cell>
      </m-list-section>
    </MobilePage>
  );
};

const MobileCheckboxDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [checked, setChecked] = useState(true);
  const ref = useDetails<HTMLElement>({
    'm-change': (detail) => setChecked(Boolean(detail.checked)),
  });
  return (
    <MobilePage>
      <div className="m-group">
        <m-checkbox ref={ref} checked={checked} label={c(locale, '同步到 iCloud', 'Sync to iCloud')}></m-checkbox>
        <m-checkbox checked label={c(locale, '允许蜂窝数据', 'Allow cellular data')}></m-checkbox>
        <m-checkbox label={c(locale, '下载高质量媒体', 'Download high quality media')}></m-checkbox>
      </div>
    </MobilePage>
  );
};

const MobileRadioDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('standard');
  const ref = useDetails<HTMLElement>({
    'm-change': (detail) => setValue(String(detail.value ?? '')),
  });
  return (
    <MobilePage>
      <m-radio-group
        ref={ref}
        label={c(locale, '配送方式', 'Delivery')}
        value={value}
        options={[
          { value: 'standard', label: c(locale, '标准配送', 'Standard'), description: c(locale, '3–5 个工作日', '3–5 business days') },
          { value: 'express', label: c(locale, '加急配送', 'Express'), description: c(locale, '明天送达', 'Arrives tomorrow') },
          { value: 'pickup', label: c(locale, '门店自提', 'Pick up in store'), description: c(locale, '今天可取', 'Ready today') },
        ]}
      ></m-radio-group>
    </MobilePage>
  );
};

const MobileSegmentedDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('week');
  const ref = useDetails<HTMLElement>({
    'm-change': (detail) => setValue(String(detail.value ?? '')),
  });
  return (
    <MobilePage>
      <div className="m-stack">
        <m-segmented
          ref={ref}
          value={value}
          options={[
            { value: 'day', label: c(locale, '日', 'Day') },
            { value: 'week', label: c(locale, '周', 'Week') },
            { value: 'month', label: c(locale, '月', 'Month') },
          ]}
        ></m-segmented>
        <p className="demo-note">
          {c(locale, '当前视图：', 'Active view: ')}
          {value}
        </p>
      </div>
    </MobilePage>
  );
};

const MobileSheetDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({ 'm-close': () => setOpen(false) });
  return (
    <div className="m-app">
      <div className="m-scroll">
        <m-nav-bar title={c(locale, '项目详情', 'Project')} back-label={c(locale, '返回', 'Back')}></m-nav-bar>
        <div className="m-page">
          <div className="m-summary-card">
            <span className="demo-eyebrow">{c(locale, '项目', 'Project')}</span>
            <h2>Acme Storefront</h2>
            <p>{c(locale, '上次部署于 2 分钟前', 'Deployed 2 minutes ago')}</p>
          </div>
          <div className="m-group">
            <m-list-cell title={c(locale, '状态', 'Status')} value={c(locale, '运行中', 'Live')} chevron interactive></m-list-cell>
            <m-list-cell title={c(locale, '负责人', 'Owner')} value="Lin Chen" chevron interactive></m-list-cell>
            <m-list-cell title={c(locale, '区域', 'Region')} value="US West" chevron interactive></m-list-cell>
          </div>
          <m-button variant="primary" block onClick={() => setOpen(true)} data-testid="sheet-trigger">
            {c(locale, '打开筛选器', 'Open filters')}
          </m-button>
        </div>
      </div>
      <m-sheet ref={ref} open={open} title={c(locale, '筛选器', 'Filters')} data-testid="mobile-sheet">
        <m-radio-group
          label={c(locale, '状态', 'Status')}
          value="live"
          options={[
            { value: 'live', label: c(locale, '运行中', 'Live') },
            { value: 'draft', label: c(locale, '草稿', 'Draft') },
            { value: 'archived', label: c(locale, '已归档', 'Archived') },
          ]}
        ></m-radio-group>
        <div className="m-sheet-foot">
          <m-button variant="primary" block onClick={() => setOpen(false)}>
            {c(locale, '应用筛选', 'Apply filters')}
          </m-button>
        </div>
      </m-sheet>
    </div>
  );
};

interface MobileToastElement extends HTMLElement {
  push(message: string): number;
}

const MobileToastDemo: ComponentType<DemoProps> = ({ locale }) => {
  const stack = useRef<MobileToastElement>(null);
  return (
    <MobilePage>
      <div className="m-stack">
        <m-button variant="tinted" block onClick={() => stack.current?.push(c(locale, '链接已复制', 'Link copied'))}>
          {c(locale, '显示提示', 'Show toast')}
        </m-button>
        <m-button variant="gray" block onClick={() => stack.current?.push(c(locale, '已保存到资料库', 'Saved to library'))}>
          {c(locale, '另一个提示', 'Another toast')}
        </m-button>
      </div>
      <m-toast-stack ref={stack}></m-toast-stack>
    </MobilePage>
  );
};

const MobileBadgeDemo: ComponentType<DemoProps> = ({ locale }) => (
  <MobilePage>
    <div className="m-stack">
      <div className="m-row">
        <m-badge tone="danger">3</m-badge>
        <m-badge tone="info">New</m-badge>
        <m-badge tone="success">{c(locale, '已连接', 'Connected')}</m-badge>
        <m-badge tone="neutral">Beta</m-badge>
      </div>
      <div className="m-row">
        <m-avatar name="Lin Chen" size={44}></m-avatar>
        <m-badge tone="danger" variant="dot"></m-badge>
        <m-badge tone="info" variant="dot"></m-badge>
      </div>
    </div>
  </MobilePage>
);

const MobileAvatarDemo: ComponentType<DemoProps> = () => (
  <MobilePage>
    <div className="m-stack">
      <div className="m-row center">
        <m-avatar name="Lin Chen" size={72} status="online"></m-avatar>
        <m-avatar name="Maya Ortiz" size={56}></m-avatar>
        <m-avatar name="Kenji Sato" size={44}></m-avatar>
      </div>
      <div className="m-group">
        <m-list-cell title="Lin Chen" subtitle="Product design" chevron interactive>
          <m-avatar slot="icon" name="Lin Chen" size={36} status="online"></m-avatar>
        </m-list-cell>
        <m-list-cell title="Maya Ortiz" subtitle="Engineering" chevron interactive>
          <m-avatar slot="icon" name="Maya Ortiz" size={36}></m-avatar>
        </m-list-cell>
      </div>
    </div>
  </MobilePage>
);

const libraryRowsFor = (locale: string) => [
  { title: c(locale, '界面动效', 'Interface Motion'), subtitle: 'Sofia Alvarez', value: c(locale, '4 小时', '4h') },
  { title: c(locale, '用令牌做设计', 'Designing With Tokens'), subtitle: 'Lin Chen', value: c(locale, '1 天', '1d') },
  { title: c(locale, '安静的界面', 'The Quiet Interface'), subtitle: 'Noah Williams', value: c(locale, '2 天', '2d') },
  { title: c(locale, '系统而非屏幕', 'Systems, Not Screens'), subtitle: 'Maya Ortiz', value: c(locale, '3 天', '3d') },
  { title: c(locale, '网格与节奏', 'Grids and Rhythm'), subtitle: 'Kenji Sato', value: c(locale, '5 天', '5d') },
  { title: c(locale, '情境中的编辑', 'Editing in Context'), subtitle: 'Ana Silva', value: c(locale, '1 周', '1w') },
  { title: c(locale, '克制的理由', 'A Case for Restraint'), subtitle: 'Lin Chen', value: c(locale, '1 周', '1w') },
  { title: c(locale, '动效即含义', 'Motion as Meaning'), subtitle: 'Maya Ortiz', value: c(locale, '2 周', '2w') },
];

const MobileNavBarDemo: ComponentType<DemoProps> = ({ locale }) => (
  <div className="m-app">
    <div className="m-scroll" data-testid="mobile-nav-scroll">
      <m-nav-bar title={c(locale, '资料库', 'Library')} backLabel={c(locale, '首页', 'Home')} largeTitle>
        <m-badge slot="actions" tone="info">
          {c(locale, '新建', 'New')}
        </m-badge>
      </m-nav-bar>
      <div className="m-page tight">
        <div className="m-group">
          {libraryRowsFor(locale).map((row) => (
            <m-list-cell
              key={row.title}
              title={row.title}
              subtitle={row.subtitle}
              value={row.value}
              chevron
              interactive
              onClick={() => showToast(c(locale, `打开《${row.title}》`, `Opening ${row.title}`))}
            ></m-list-cell>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const MobileTabBarDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('library');
  const ref = useDetails<HTMLElement>({
    'm-change': (detail) => setValue(String(detail.value ?? '')),
  });
  return (
    <div className="m-app">
      <div className="m-scroll">
        <m-nav-bar title={c(locale, '资料库', 'Library')}></m-nav-bar>
        <div className="m-page tight">
          <div className="m-summary-card">
            <span className="demo-eyebrow">{c(locale, '最近', 'Recent')}</span>
            <h2>{c(locale, '继续阅读', 'Pick up where you left off')}</h2>
            <p>{c(locale, '3 本未读完 · 12 条标注', '3 in progress · 12 highlights')}</p>
          </div>
          <div className="m-group">
            {libraryRowsFor(locale).slice(0, 4).map((row) => (
              <m-list-cell
                key={row.title}
                title={row.title}
                subtitle={row.subtitle}
                value={row.value}
                chevron
                interactive
                onClick={() => showToast(c(locale, `打开《${row.title}》`, `Opening ${row.title}`))}
              ></m-list-cell>
            ))}
          </div>
        </div>
      </div>
      <m-tab-bar
        ref={ref}
        value={value}
        data-testid="mobile-tabbar-demo"
        items={[
          { id: 'home', label: c(locale, '首页', 'Home'), icon: 'home' },
          { id: 'search', label: c(locale, '搜索', 'Search'), icon: 'search' },
          { id: 'library', label: c(locale, '资料库', 'Library'), icon: 'library' },
          { id: 'profile', label: c(locale, '我的', 'Profile'), icon: 'user' },
        ]}
      ></m-tab-bar>
    </div>
  );
};

const mobileListIcons: Record<string, ReactNode> = {
  wifi: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M3 9a15 15 0 0 1 18 0M6.5 12.5a10 10 0 0 1 11 0M10 16a5 5 0 0 1 4 0"></path>
      <circle cx="12" cy="19" r="1"></circle>
    </svg>
  ),
  bluetooth: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="m7 7 10 10-5 4V3l5 4L7 17"></path>
    </svg>
  ),
  hotspot: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="2"></circle>
      <path d="M7.5 7.5a6 6 0 0 0 0 9M16.5 7.5a6 6 0 0 1 0 9M4.5 4.5a10 10 0 0 0 0 15M19.5 4.5a10 10 0 0 1 0 15"></path>
    </svg>
  ),
  shield: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M12 3 5 6v5c0 4.5 3 7.5 7 10 4-2.5 7-5.5 7-10V6z"></path>
      <path d="m9 12 2 2 4-4"></path>
    </svg>
  ),
};

const MobileListCellDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(true);
  const ref = useDetails<HTMLElement>({ 'm-toggle': (detail) => setOpen(Boolean(detail.open)) });
  return (
  <MobilePage>
    <m-list-section ref={ref} data-testid="mobile-list-section" collapsible open={open} header={c(locale, '网络', 'Network')} footer={c(locale, '点击分组标题收起或展开。', 'Tap the group header to collapse or expand.')}>
      <m-list-cell title={c(locale, '无线局域网', 'Wi-Fi')} value="Acme Office" chevron interactive icon-tone="sky" onClick={() => showToast(c(locale, '无线局域网已连接', 'Wi-Fi connected'))}>
        <span slot="icon" className="m-cell-icon">{mobileListIcons.wifi}</span>
      </m-list-cell>
      <m-list-cell title={c(locale, '蓝牙', 'Bluetooth')} value={c(locale, '开启', 'On')} chevron interactive icon-tone="indigo" onClick={() => showToast(c(locale, '蓝牙设置已打开', 'Bluetooth settings opened'))}>
        <span slot="icon" className="m-cell-icon">{mobileListIcons.bluetooth}</span>
      </m-list-cell>
      <m-list-cell
        title={c(locale, '个人热点', 'Personal Hotspot')}
        subtitle={c(locale, '共享蜂窝网络', 'Share your cellular connection')}
        value={c(locale, '关闭', 'Off')}
        chevron
        large
        interactive
        icon-tone="mint"
        onClick={() => showToast(c(locale, '个人热点已关闭', 'Personal Hotspot is off'))}
      >
        <span slot="icon" className="m-cell-icon">{mobileListIcons.hotspot}</span>
      </m-list-cell>
      <m-list-cell title="VPN" subtitle={c(locale, '未连接', 'Not connected')} chevron interactive icon-tone="violet" onClick={() => showToast(c(locale, 'VPN 未连接', 'VPN is not connected'))}>
        <span slot="icon" className="m-cell-icon">{mobileListIcons.shield}</span>
      </m-list-cell>
    </m-list-section>
    <p className="demo-note">
      {c(locale, '有图标时分隔线从 64px 内缩；分组标题可键盘聚焦并切换展开状态。', 'With an icon, dividers inset 64px; the group header is keyboard focusable and toggles expansion.')}
    </p>
  </MobilePage>
  );
};

const MobileActionSheetDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({
    'm-close': () => setOpen(false),
    'm-action': (detail) => {
      setOpen(false);
      if (detail.id === 'delete') showToast(c(locale, '项目已删除', 'Project deleted'), 'danger');
      else showToast(c(locale, `已选择：${String(detail.id)}`, `Selected: ${String(detail.id)}`));
    },
  });
  return (
    <MobilePage>
      <div className="m-group">
        <m-list-cell title="Acme Storefront" subtitle={c(locale, '上次部署于 2 分钟前', 'Deployed 2 minutes ago')} chevron interactive onClick={() => showToast(c(locale, '已打开项目 Acme Storefront', 'Opened Acme Storefront'))}></m-list-cell>
        <m-list-cell title={c(locale, '共享', 'Share')} chevron interactive onClick={() => showToast(c(locale, '已打开共享面板', 'Share panel opened'))}></m-list-cell>
      </div>
      <m-button variant="gray" block onClick={() => setOpen(true)} data-testid="action-sheet-trigger">
        {c(locale, '更多操作', 'More actions')}
      </m-button>
      <m-action-sheet
        ref={ref}
        open={open}
        title="Acme Storefront"
        message={c(locale, '选择一个操作', 'Choose an action')}
        cancelLabel={c(locale, '取消', 'Cancel')}
        items={[
          { id: 'duplicate', label: c(locale, '复制项目', 'Duplicate project') },
          { id: 'transfer', label: c(locale, '转移所有权', 'Transfer ownership') },
          { id: 'archive', label: c(locale, '归档', 'Archive') },
          { id: 'delete', label: c(locale, '删除项目', 'Delete project'), danger: true },
        ]}
      ></m-action-sheet>
    </MobilePage>
  );
};

const searchableRowsFor = (locale: string) => [
  { title: 'Lin Chen', subtitle: c(locale, '设计系统', 'Design systems'), value: c(locale, '在线', 'Online') },
  { title: 'Maya Ortiz', subtitle: c(locale, '工程', 'Engineering'), value: c(locale, '2 分钟', '2m') },
  { title: 'Kenji Sato', subtitle: c(locale, '动效', 'Motion'), value: c(locale, '1 小时', '1h') },
  { title: 'Ana Silva', subtitle: c(locale, '文档', 'Docs'), value: c(locale, '1 天', '1d') },
  { title: 'Noah Williams', subtitle: c(locale, '产品', 'Product'), value: c(locale, '3 天', '3d') },
];

const MobileSearchBarDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [query, setQuery] = useState('');
  const ref = useDetails<HTMLElement>({
    'm-search': (detail) => setQuery(String(detail.value ?? '')),
    'm-cancel': () => setQuery(''),
  });
  const visible = searchableRowsFor(locale).filter((row) =>
    `${row.title} ${row.subtitle}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <MobilePage>
      <m-search-bar
        ref={ref}
        placeholder={c(locale, '搜索成员', 'Search people')}
        showCancel
        cancelLabel={c(locale, '取消', 'Cancel')}
      ></m-search-bar>
      <div className="m-group">
        {visible.map((row) => (
          <m-list-cell key={row.title} title={row.title} subtitle={row.subtitle} value={row.value} chevron interactive onClick={() => showToast(c(locale, `打开 ${row.title} 的资料`, `Opening ${row.title}'s profile`))}></m-list-cell>
        ))}
        {visible.length === 0 ? <p className="demo-note center">{c(locale, '没有匹配的成员', 'No matching people')}</p> : null}
      </div>
    </MobilePage>
  );
};

const MobileAlertDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({
    'm-close': () => setOpen(false),
    'm-action': (detail) => {
      setOpen(false);
      if (detail.id === 'delete') showToast(c(locale, '项目已删除', 'Project deleted'), 'danger');
    },
  });
  return (
    <MobilePage>
      <div className="m-group">
        <m-list-cell title={c(locale, '删除项目', 'Delete project')} subtitle={c(locale, '此操作无法撤销', 'This action cannot be undone')} chevron interactive></m-list-cell>
      </div>
      <m-button variant="danger" block onClick={() => setOpen(true)} data-testid="alert-trigger">
        {c(locale, '删除项目', 'Delete project')}
      </m-button>
      <m-alert
        ref={ref}
        open={open}
        title={c(locale, '删除项目？', 'Delete project?')}
        message={c(locale, '所有部署和分析数据将被永久移除。', 'All deployments and analytics will be permanently removed.')}
        actions={[
          { id: 'cancel', label: c(locale, '取消', 'Cancel') },
          { id: 'delete', label: c(locale, '删除', 'Delete'), danger: true },
        ]}
      ></m-alert>
    </MobilePage>
  );
};

function MobileSwipeRow({
  title,
  locale,
  onNotice,
}: {
  title: string;
  locale: string;
  onNotice: (message: string) => void;
}) {
  const ref = useDetails<HTMLElement>({
    'm-action': (detail) => onNotice(`${title} · ${String(detail.id)}`),
  });
  return (
    <m-swipe-action
      ref={ref}
      actions={[
        { id: 'more', label: c(locale, '更多', 'More') },
        { id: 'delete', label: c(locale, '删除', 'Delete'), tone: 'danger' },
      ]}
    >
      <m-list-cell
        title={title}
        subtitle={c(locale, '左滑查看操作', 'Swipe left for actions')}
        chevron
        interactive
        onClick={() => onNotice(c(locale, `${title} · 已打开详情`, `${title} · details opened`))}
      ></m-list-cell>
    </m-swipe-action>
  );
}

const MobileSwipeActionDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [notice, setNotice] = useState('');
  return (
    <MobilePage>
      <div className="m-group">
        {[c(locale, '设计评审', 'Design review'), c(locale, '每周同步', 'Weekly sync'), c(locale, '发布说明', 'Release notes')].map((title) => (
          <MobileSwipeRow key={title} title={title} locale={locale} onNotice={setNotice} />
        ))}
      </div>
      <p className="demo-note">
        {notice || c(locale, '左滑超过 30% 吸附展开，否则回弹。', 'Swipe past 30% to snap open; otherwise it rebounds.')}
      </p>
    </MobilePage>
  );
};

/* -------------------------------------------------------------------- map it */

const desktopDemosBase: Record<string, ComponentType<DemoProps>> = {
  button: DesktopButtonDemo,
  input: DesktopInputDemo,
  select: DesktopSelectDemo,
  switch: DesktopSwitchDemo,
  checkbox: DesktopCheckboxDemo,
  radio: DesktopRadioDemo,
  segmented: DesktopSegmentedDemo,
  table: DesktopTableDemo,
  'table:sort-filter': DesktopTableSortFilterDemo,
  'table:fixed': DesktopTableFixedDemo,
  'table:tree-expand': DesktopTableTreeDemo,
  'table:expandable': DesktopTableExpandableDemo,
  'table:editable': DesktopTableEditableDemo,
  'table:virtual': DesktopTableVirtualDemo,
  'table:remote': DesktopTableRemoteDemo,
  'table:columns': DesktopTableColumnsDemo,
  'table:grouped': DesktopTableGroupedDemo,
  'table:states': DesktopTableStatesDemo,
  dialog: DesktopDialogDemo,
  sheet: DesktopSheetDemo,
  toast: DesktopToastDemo,
  tooltip: DesktopTooltipDemo,
  tabs: DesktopTabsDemo,
  pagination: DesktopPaginationDemo,
  badge: DesktopBadgeDemo,
  avatar: DesktopAvatarDemo,
  'search-field': DesktopSearchFieldDemo,
  'command-palette': DesktopCommandPaletteDemo,
  'context-menu': DesktopContextMenuDemo,
  sidebar: DesktopSidebarDemo,
  toolbar: DesktopToolbarDemo,
};

const mobileDemosBase: Record<string, ComponentType<DemoProps>> = {
  button: MobileButtonDemo,
  input: MobileInputDemo,
  switch: MobileSwitchDemo,
  checkbox: MobileCheckboxDemo,
  radio: MobileRadioDemo,
  segmented: MobileSegmentedDemo,
  sheet: MobileSheetDemo,
  toast: MobileToastDemo,
  badge: MobileBadgeDemo,
  avatar: MobileAvatarDemo,
  'nav-bar': MobileNavBarDemo,
  'tab-bar': MobileTabBarDemo,
  'list-cell': MobileListCellDemo,
  'action-sheet': MobileActionSheetDemo,
  'search-bar': MobileSearchBarDemo,
  alert: MobileAlertDemo,
  'swipe-action': MobileSwipeActionDemo,
};

export const desktopDemos: Record<string, ComponentType<DemoProps>> = {
  ...desktopDemosBase,
  ...desktopDemosPhase2,
  ...desktopDemosV4,
};

export const mobileDemos: Record<string, ComponentType<DemoProps>> = {
  ...mobileDemosBase,
  ...mobileDemosPhase2,
  ...mobileDemosV4,
};
