export type Platform = 'desktop' | 'mobile' | 'both';

export interface PropRow {
  name: string;
  type: string;
  def: string;
  zh: string;
  en: string;
}

export interface RegistryVariant {
  id: string;
  zh: string;
  en: string;
}

export interface RegistryEntry {
  id: string;
  name: string;
  tag: string;
  platform: Platform;
  zh: string;
  en: string;
  keywords: string;
  code: Partial<Record<'desktop' | 'mobile', string>>;
  props: PropRow[];
  a11y: { zh: string[]; en: string[] };
  category?: string;
  status?: 'new' | 'beta';
  variants?: RegistryVariant[];
}

import { registryAdditions } from './registry-additions';
import { registryPhase2 } from './registry-phase2';

const p = (name: string, type: string, def: string, zh: string, en: string): PropRow => ({
  name,
  type,
  def,
  zh,
  en,
});

const baseRegistry: RegistryEntry[] = [
  {
    id: 'button',
    name: 'Button',
    tag: 'd-button / m-button',
    platform: 'both',
    zh: '一行主操作，层级由填充强度而不是阴影表达。',
    en: 'One clear action per row, with hierarchy expressed by fill strength rather than shadow.',
    keywords: 'button action cta primary secondary tinted',
    code: {
      desktop: `<d-button variant="primary" size="md">Save changes</d-button>\n<d-button variant="secondary" size="sm">Cancel</d-button>`,
      mobile: `<m-button variant="tinted" block>Continue</m-button>`,
    },
    props: [
      p('variant', "'primary' | 'secondary' | 'tertiary' | 'tinted' | 'gray' | 'danger'", "'secondary'", '视觉层级', 'Visual emphasis'),
      p('size', "'sm' | 'md' | 'lg'", "'md'", '桌面 28/32px，移动 44/50px', '28/32px desktop, 44/50px mobile'),
      p('block', 'boolean', 'false', '撑满可用宽度', 'Fill the available width'),
      p('loading', 'boolean', 'false', '显示进度并禁用按压', 'Show progress and suppress press'),
      p('disabled', 'boolean', 'false', '禁用交互', 'Disable interaction'),
    ],
    a11y: {
      zh: ['保留原生 button 语义与键盘触发', '禁用态使用 disabled，而不是仅降低透明度'],
      en: ['Keeps native button semantics and keyboard activation', 'Disabled state uses the disabled attribute, not opacity alone'],
    },
  },
  {
    id: 'input',
    name: 'Input',
    tag: 'd-input / m-input',
    platform: 'both',
    zh: '安静的输入容器，聚焦时才出现清晰的强调色轮廓。',
    en: 'A quiet input container that only shows a crisp accent outline on focus.',
    keywords: 'input field text form email password',
    code: {
      desktop: `<d-input label="Email" placeholder="you@example.com" clearable></d-input>`,
      mobile: `<m-input label="Email" placeholder="you@example.com" clearable></m-input>`,
    },
    props: [
      p('label', 'string', "''", '字段标签', 'Field label'),
      p('value', 'string', "''", '当前值', 'Current value'),
      p('hint', 'string', "''", '辅助说明或错误信息', 'Hint or error message'),
      p('invalid', 'boolean', 'false', '显示错误边框与色彩', 'Show error border and color'),
      p('clearable', 'boolean', 'false', '有值时显示清除按钮', 'Show a clear button when filled'),
    ],
    a11y: {
      zh: ['标签与输入框关联，错误通过 aria-invalid 表达', '占位符不替代标签'],
      en: ['Label is associated with the input and errors set aria-invalid', 'Placeholders never replace labels'],
    },
  },
  {
    id: 'select',
    name: 'Select',
    tag: 'd-select',
    platform: 'desktop',
    zh: '带分组和键盘导航的桌面选择器，弹层轻而克制。',
    en: 'A desktop picker with grouping and full keyboard navigation in a restrained popover.',
    keywords: 'select picker dropdown listbox option',
    code: {
      desktop: `<d-select\n  label="Environment"\n  .options=\${options}\n  .value=\${'production'}\n></d-select>`,
    },
    props: [
      p('options', 'SelectOption[]', '[]', '选项数组，可带 group', 'Option array, optionally grouped'),
      p('value', 'string', "''", '当前选项值', 'Selected value'),
      p('label', 'string', "''", '触发器上方的标签', 'Label above the trigger'),
      p('disabled', 'boolean', 'false', '禁用打开', 'Prevent opening'),
    ],
    a11y: {
      zh: ['触发器暴露 aria-expanded 和 listbox 语义', '支持方向键、Home/End、Enter 与 Esc'],
      en: ['Trigger exposes aria-expanded and listbox semantics', 'Arrow keys, Home/End, Enter and Esc are supported'],
    },
  },
  {
    id: 'switch',
    name: 'Switch',
    tag: 'd-switch / m-switch',
    platform: 'both',
    zh: '立即生效的二元设置，移动端使用 51 × 31 的触控比例。',
    en: 'An immediate binary setting, sized 51 × 31 on mobile for comfortable touch.',
    keywords: 'switch toggle boolean setting',
    code: {
      desktop: `<d-switch checked label="Notifications"></d-switch>`,
      mobile: `<m-switch checked></m-switch>`,
    },
    props: [
      p('checked', 'boolean', 'false', '开关状态', 'On/off state'),
      p('disabled', 'boolean', 'false', '禁止切换', 'Prevent toggling'),
      p('label', 'string', "''", '桌面端可选的文字标签', 'Optional desktop text label'),
    ],
    a11y: {
      zh: ['使用 role="switch" 与 aria-checked', '按压时只做轻微形变，不影响命中区域'],
      en: ['Uses role="switch" with aria-checked', 'Press feedback never shrinks the hit area'],
    },
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    tag: 'd-checkbox / m-checkbox',
    platform: 'both',
    zh: '勾选时描边路径逐段绘制，而不是整块颜色闪过。',
    en: 'The check draws along its path instead of flashing a block of color.',
    keywords: 'checkbox check multi select form',
    code: {
      desktop: `<d-checkbox checked label="Include archived items"></d-checkbox>`,
      mobile: `<m-checkbox checked label="Include archived items"></m-checkbox>`,
    },
    props: [
      p('checked', 'boolean', 'false', '选中状态', 'Checked state'),
      p('label', 'string', "''", '紧跟方框的标签', 'Label after the box'),
      p('disabled', 'boolean', 'false', '禁用交互', 'Disable interaction'),
    ],
    a11y: {
      zh: ['role="checkbox" 与 aria-checked 同步', '移动端整行高度不少于 44pt'],
      en: ['role="checkbox" stays in sync with aria-checked', 'Mobile rows keep at least a 44pt target'],
    },
  },
  {
    id: 'radio',
    name: 'Radio',
    tag: 'd-radio / d-radio-group / m-radio-group',
    platform: 'both',
    zh: '单选点从中心轻微放大，组内保持单一选择。',
    en: 'The dot scales gently from the center while the group enforces a single choice.',
    keywords: 'radio group single choice option',
    code: {
      desktop: `<d-radio-group label="Plan">\n  <d-radio name="plan" value="pro" checked label="Pro"></d-radio>\n  <d-radio name="plan" value="team" label="Team"></d-radio>\n</d-radio-group>`,
      mobile: `<m-radio-group\n  .options=\${plans}\n  .value=\${'pro'}\n></m-radio-group>`,
    },
    props: [
      p('checked', 'boolean', 'false', '桌面单选项选中状态', 'Checked state on desktop radio'),
      p('value', 'string', "''", '选项值 / 组当前值', 'Option value / group value'),
      p('options', 'RadioOption[]', '[]', '移动端整组选项', 'Mobile group options'),
      p('label', 'string', "''", '组标签', 'Group label'),
    ],
    a11y: {
      zh: ['组容器使用 radiogroup 语义', '点击整行即可选择，移动端 52px 行高'],
      en: ['The group container carries radiogroup semantics', 'The whole row is tappable at 52px on mobile'],
    },
  },
  {
    id: 'segmented',
    name: 'Segmented',
    tag: 'd-segmented / m-segmented',
    platform: 'both',
    zh: '轻量视图切换，滑块在 240ms 内移动而不是重新绘制。',
    en: 'A lightweight view switcher whose thumb glides over 240ms instead of redrawing.',
    keywords: 'segmented control tabs switch view filter',
    code: {
      desktop: `<d-segmented\n  .options=\${[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]}\n  value="day"\n></d-segmented>`,
      mobile: `<m-segmented .options=\${views} value="week"></m-segmented>`,
    },
    props: [
      p('options', 'SegmentOption[]', '[]', '各分段标签与值', 'Segment labels and values'),
      p('value', 'string', "''", '当前分段', 'Active segment'),
      p('disabled', 'boolean', 'false', '禁用切换', 'Disable switching'),
    ],
    a11y: {
      zh: ['使用 tablist/tab 语义并支持方向键', '选中态同时由文字颜色和滑块表达'],
      en: ['Uses tablist/tab semantics with arrow-key support', 'Selection is conveyed by both color and the thumb'],
    },
  },
  {
    id: 'table',
    name: 'Table',
    tag: 'd-table',
    platform: 'desktop',
    zh: '数据表格：固定列、列宽拖拽、列设置、多列排序、筛选、内置与远程分页、选择、可展开图标列、树形、编辑、虚拟滚动与汇总。',
    en: 'Data table with fixed columns, resize, column settings, multi-sort, filters, local and remote pagination, selection, an expandable icon column, trees, editing, virtual scrolling and summaries.',
    keywords: 'table data grid fixed columns sort filter pagination selection tree virtual editable summary',
    code: {
      desktop: `<d-table\n  selectable\n  resizable\n  searchable\n  column-panel\n  sort-mode="multiple"\n  virtual\n  .columns=\${columns}\n  .rows=\${rows}\n  .pagination=\${{ pageSize: 10, remote: true, total: 240 }}\n  .selectedKeys=\${keys}\n></d-table>`,
    },
    props: [
      p('columns', 'TableColumn[]', '[]', '列定义（见下方列字段）', 'Column definitions (see column fields)'),
      p('rows / dataSource', 'TableRow[]', '[]', '数据行，可由 children 组成树', 'Data rows; children build a tree'),
      p('rowKey / keyField', 'string', "'id'", '行唯一键字段', 'Field used as the unique row key'),
      p('resizable', 'boolean', 'false', '拖动列边界调整宽度', 'Drag column edges to resize'),
      p('sortMode', "'single' | 'multiple'", "'single'", '单列或累计多列排序', 'Single or cumulative multi-column sort'),
      p('sorts', 'TableSort[]', 'undefined', '受控排序状态', 'Controlled sort state'),
      p('filters', 'Record<string, string>', '{}', '兼容旧版单值筛选', 'Legacy single-value filters'),
      p('searchable', 'boolean', 'false', '显示全局搜索框', 'Show a global search box'),
      p('searchText', 'string', 'undefined', '受控搜索文本', 'Controlled search text'),
      p('columnPanel', 'boolean', 'false', '显示列显示/排序面板', 'Show the column visibility and order panel'),
      p('columnDraggable', 'boolean', 'false', '允许拖动列头排序', 'Allow drag-sorting column headers'),
      p('hiddenColumnKeys', 'string[]', 'undefined', '受控隐藏列', 'Controlled hidden column keys'),
      p('columnOrder', 'string[]', 'undefined', '受控列顺序', 'Controlled column order'),
      p('selectable', 'boolean', 'false', '显示选择列与批量操作条', 'Show selection column and batch bar'),
      p('selectionType', "'checkbox' | 'radio'", "'checkbox'", '多选或单选', 'Checkbox multi-select or radio single-select'),
      p('selectedKeys', 'Array<string | number>', '[]', '受控选中键，可跨页保留', 'Controlled selected keys, kept across pages'),
      p('preserveSelectedRowKeys', 'boolean', 'false', '全选/清空时保留其他页选择', 'Keep selections from other pages on select-all'),
      p('paginated', 'boolean', 'false', '启用内置分页', 'Enable built-in pagination'),
      p('pageSize / pageSizes', 'number / number[]', '5 / [5, 10, 20]', '默认页大小与可选项', 'Default page size and options'),
      p('pagination', 'TablePagination', 'undefined', 'current、pageSize、total、remote、showSizeChanger', 'current, pageSize, total, remote, showSizeChanger'),
      p('expandable', 'boolean', 'false', '显示展开行开关', 'Show row expansion toggles'),
      p('expandColumn', 'boolean', 'false', '独立展开图标列（在选择列之前）', 'Dedicated expand icon column before selection'),
      p('expandActions', 'boolean', 'false', '表头显示全部展开/收起', 'Show expand-all and collapse-all in the header'),
      p('expandedRowKeys', 'Array<string | number>', 'undefined', '受控展开键', 'Controlled expanded row keys'),
      p('expandRender', '(row, index) => unknown', 'undefined', '展开行内容', 'Expanded row content'),
      p('expandIconRender', '(row, expanded) => unknown', 'undefined', '自定义展开图标内容', 'Custom expand icon content'),
      p('rowExpandable', '(row) => boolean', 'undefined', '限制可展开的行；不可展开时按钮禁用', 'Limit which rows can expand; the button is disabled otherwise'),
      p('editable', 'boolean', 'false', '开启单元格双击编辑', 'Enable double-click cell editing'),
      p('editValues', 'Record<string, unknown>', 'undefined', '受控编辑值，键为 row:column', 'Controlled edit values keyed row:column'),
      p('virtual', 'boolean', 'false', '大数据量虚拟滚动', 'Virtual scrolling for large data'),
      p('rowHeight', 'number', '44', '虚拟滚动的行高估算', 'Estimated row height for virtualization'),
      p('height', 'number | string', 'undefined', '滚动视口高度', 'Scroll viewport height'),
      p('stickyHeader', 'boolean', 'true', '固定表头', 'Keep the header sticky'),
      p('headerTone', "'plain' | 'tinted'", "'tinted'", '表头色调；plain 恢复旧版纯白紧凑表头，tinted 使用品牌浅染与 14px/600 字阶', 'Header tone; plain restores the previous flat compact header, tinted uses a branded wash with 14px/600 labels'),
      p('summary', 'Record<string, unknown>', 'undefined', '汇总行内容，键为列 key', 'Summary cells keyed by column'),
      p('summaryLabel', 'string', "'Summary'", '汇总行首列文案', 'First summary cell label'),
      p('bordered / striped', 'boolean', 'false', '边框与斑马纹', 'Borders and zebra rows'),
      p('size', "'sm' | 'md' | 'lg'", "'md'", '行高与密度', 'Row height and density'),
      p('rowClassName', 'string | (row, index) => string', 'undefined', '自定义行类名', 'Custom row class names'),
      p('loading', 'boolean', 'false', '显示加载骨架', 'Render loading skeleton'),
      p('emptyTitle / emptyHint', 'string', 'No results', '空状态标题与提示', 'Empty title and hint'),
      p('caption / label', 'string', 'Data table', '表格说明与无障碍名称', 'Caption and accessible name'),
      p('clearLabel / countSuffix', 'string', "'Clear' / 'selected'", '批量条文案', 'Batch bar labels'),
      p('columns[].key / label', 'string', '—', '列字段与显示名', 'Column field and label'),
      p('columns[].width', 'number', '140', '初始列宽', 'Initial column width'),
      p('columns[].align / mono', "'left' | 'center' | 'right' / boolean", '—', '对齐与等宽数字', 'Alignment and monospace numerals'),
      p('columns[].sortable', 'boolean', 'false', '允许该列排序', 'Allow sorting this column'),
      p('columns[].filter', 'TableFilterOption[]', 'undefined', '筛选下拉选项', 'Filter menu options'),
      p('columns[].filterMultiple', 'boolean', 'false', '多选筛选（默认单选）', 'Multi-select filtering (single by default)'),
      p('columns[].filteredValue', 'string[]', 'undefined', '受控筛选值', 'Controlled filter values'),
      p('columns[].fixed', "'left' | 'right'", 'undefined', '固定列及阴影分界', 'Fixed column with edge shadow'),
      p('columns[].ellipsis', 'boolean', 'false', '溢出省略并悬停显示全文', 'Ellipsis with a full-value title'),
      p('columns[].hidden', 'boolean', 'false', '默认隐藏该列', 'Hide this column by default'),
      p('columns[].editable', 'boolean', 'false', '允许编辑该列', 'Allow editing this column'),
      p('columns[].children', 'TableColumn[]', 'undefined', '多级表头分组', 'Grouped multi-level headers'),
      p('columns[].render', '(value, row, index) => unknown', 'undefined', '自定义单元格内容', 'Custom cell content'),
      p('columns[].className', 'string', '—', '附加单元格类名', 'Extra cell class name'),
    ],
    a11y: {
      zh: [
        'role=grid、aria-rowcount/colcount；可排序列头带 aria-sort',
        '行使用 aria-selected 与 aria-expanded，选择框有逐行标签',
        '行可聚焦，支持 ↑/↓/Home/End，Enter/空格选择，←/→ 展开树',
        '固定列与表头保持可读；加载态带 aria-busy，caption 提供表格名称',
        '表头文字与染色底在明暗主题下均保持 ≥4.5:1 对比；排序/筛选态同时由颜色与图形标记表达',
      ],
      en: [
        'role=grid with aria-rowcount/colcount; sortable headers expose aria-sort',
        'Rows expose aria-selected and aria-expanded; selection inputs carry per-row labels',
        'Rows are focusable: ↑/↓/Home/End, Enter/Space to select, ←/→ to expand trees',
        'Fixed columns and headers stay readable; loading sets aria-busy and a caption names the table',
        'Header text keeps ≥4.5:1 contrast on the tinted background in both themes; sort and filter states use color plus a graphic marker',
      ],
    },
  },
  {
    id: 'dialog',
    name: 'Dialog',
    tag: 'd-dialog',
    platform: 'desktop',
    zh: '居中的确认与编辑层，遮罩轻微模糊，出现时只上浮 6px。',
    en: 'A centered layer for confirmation and editing, with a light scrim blur and a 6px rise.',
    keywords: 'dialog modal confirm overlay',
    code: {
      desktop: `<d-dialog open title="Delete project?" description="This cannot be undone.">\n  <p>All deployments and analytics will be removed.</p>\n</d-dialog>`,
    },
    props: [
      p('open', 'boolean', 'false', '控制显示', 'Control visibility'),
      p('title', 'string', "''", '对话框标题', 'Dialog title'),
      p('description', 'string', "''", '标题下的说明', 'Supporting description'),
      p('dismissible', 'boolean', 'true', '允许 Esc 与点击遮罩关闭', 'Allow Esc and scrim dismissal'),
    ],
    a11y: {
      zh: ['role="dialog" 与 aria-modal 标记', 'Esc 关闭后焦点回到触发元素（由调用方管理）'],
      en: ['Marked with role="dialog" and aria-modal', 'Return focus to the trigger after Esc (caller-owned)'],
    },
  },
  {
    id: 'sheet',
    name: 'Sheet',
    tag: 'd-sheet / m-sheet',
    platform: 'both',
    zh: '桌面从右侧滑入，移动端从底部升起并可下拉关闭。',
    en: 'Slides in from the right on desktop; rises from the bottom and drags to dismiss on mobile.',
    keywords: 'sheet drawer panel bottom drag side',
    code: {
      desktop: `<d-sheet open title="Filters">…</d-sheet>`,
      mobile: `<m-sheet open title="Filters">…</m-sheet>`,
    },
    props: [
      p('open', 'boolean', 'false', '控制显示', 'Control visibility'),
      p('title', 'string', "''", '面板标题', 'Panel title'),
      p('—', 'desktop width', '420px', 'CSS 变量 --d-sheet-width', 'Set with --d-sheet-width'),
      p('—', 'mobile drag', '30%', '下拉超过面板高度 30% 关闭', 'Dismiss past 30% of panel height'),
    ],
    a11y: {
      zh: ['Esc 关闭，遮罩可点击关闭', '移动端抓握条是唯一拖拽起点，避免与内容滚动冲突'],
      en: ['Esc and scrim clicks close the panel', 'Only the grabber starts a drag, so content scrolling stays intact'],
    },
  },
  {
    id: 'toast',
    name: 'Toast',
    tag: 'd-toast-stack / m-toast-stack',
    platform: 'both',
    zh: '不打断操作的短反馈，进度条随停留时间收缩。',
    en: 'Short, non-blocking feedback whose progress line tracks the remaining time.',
    keywords: 'toast notification feedback message status',
    code: {
      desktop: `stack.push('Changes saved', { tone: 'success' })`,
      mobile: `stack.push('Copied to clipboard')`,
    },
    props: [
      p('push(message, options)', 'method', '—', '追加一条消息并自动消失', 'Append a message that auto-dismisses'),
      p('tone', "'neutral' | 'success' | 'danger'", "'neutral'", '桌面语气与图标', 'Desktop tone and icon'),
      p('duration', 'number', '4000', '桌面停留毫秒数', 'Desktop dwell time in ms'),
    ],
    a11y: {
      zh: ['使用 role="status" 与 aria-live="polite"', '悬停时进度条暂停，便于阅读'],
      en: ['Uses role="status" with aria-live="polite"', 'Progress pauses on hover so it can be read'],
    },
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    tag: 'd-tooltip',
    platform: 'desktop',
    zh: '悬停或聚焦 120ms 后出现的短标签，只解释，不承载操作。',
    en: 'A short label after 120ms of hover or focus. It explains; it never carries actions.',
    keywords: 'tooltip hint hover label help',
    code: {
      desktop: `<d-tooltip content="Copy link">\n  <d-button size="sm">Copy</d-button>\n</d-tooltip>`,
    },
    props: [
      p('content', 'string', "''", '提示文字', 'Tooltip text'),
    ],
    a11y: {
      zh: ['聚焦时同样显示，不只依赖指针', '内容保持一行短句，避免遮挡邻近控件'],
      en: ['Shows on focus as well as hover', 'Stays a short phrase so neighbors remain visible'],
    },
  },
  {
    id: 'tabs',
    name: 'Tabs',
    tag: 'd-tabs',
    platform: 'desktop',
    zh: '同一页面的平行视图，2px 指示条跟随选中项滑动。',
    en: 'Parallel views of one page, with a 2px indicator that follows the active tab.',
    keywords: 'tabs navigation views indicator',
    code: {
      desktop: `<d-tabs\n  .items=\${[{ id: 'all', label: 'All', count: 24 }, { id: 'open', label: 'Open', count: 3 }]}\n  value="all"\n></d-tabs>`,
    },
    props: [
      p('items', 'TabItem[]', '[]', '标签与可选计数', 'Tabs with optional counts'),
      p('value', 'string', "''", '当前标签', 'Active tab'),
    ],
    a11y: {
      zh: ['tablist/tab 语义，方向键、Home、End 切换', '指示条移动不影响焦点位置'],
      en: ['tablist/tab semantics with arrows, Home and End', 'Indicator motion never moves focus'],
    },
  },
  {
    id: 'pagination',
    name: 'Pagination',
    tag: 'd-pagination',
    platform: 'desktop',
    zh: '带省略号的页码窗口，当前页用 9% 强调色底而不是实心块。',
    en: 'A page window with ellipses; the current page uses a 9% accent wash instead of a solid block.',
    keywords: 'pagination pages pager next previous',
    code: {
      desktop: `<d-pagination total="12" value="4"></d-pagination>`,
    },
    props: [
      p('total', 'number', '1', '总页数', 'Total pages'),
      p('value', 'number', '1', '当前页', 'Current page'),
      p('siblings', 'number', '1', '当前页两侧的页码数', 'Pages shown on each side'),
    ],
    a11y: {
      zh: ['当前页通过 aria-current="page" 标记', '上一页/下一页按钮带可读标签'],
      en: ['Current page is marked with aria-current="page"', 'Previous/next buttons carry readable labels'],
    },
  },
  {
    id: 'badge',
    name: 'Badge',
    tag: 'd-badge / m-badge',
    platform: 'both',
    zh: '低饱和的状态标记，颜色只表达语气，不抢主内容。',
    en: 'A low-saturation status mark: color carries tone without competing with content.',
    keywords: 'badge tag status chip label',
    code: {
      desktop: `<d-badge tone="success" dot>Active</d-badge>`,
      mobile: `<m-badge tone="info">3</m-badge>`,
    },
    props: [
      p('tone', "'neutral' | 'info' | 'success' | 'warning' | 'danger'", "'neutral'", '状态语气', 'Status tone'),
      p('variant', "'soft' | 'solid' | 'outline'", "'soft'", '桌面填充方式', 'Desktop fill style'),
      p('dot', 'boolean', 'false', '在文字前显示圆点', 'Show a leading dot'),
    ],
    a11y: {
      zh: ['颜色不是唯一信息，文字说明状态', '移动端角标数字保持等宽数字'],
      en: ['Color is never the only signal; text states the status', 'Mobile counters use tabular numerals'],
    },
  },
  {
    id: 'avatar',
    name: 'Avatar',
    tag: 'd-avatar / m-avatar',
    platform: 'both',
    zh: '首字母底色由名字稳定派生，存在感弱于内容本身。',
    en: 'Initials derive a stable tint from the name, staying quieter than the content.',
    keywords: 'avatar user profile initials presence',
    code: {
      desktop: `<d-avatar name="Lin Chen" status="online" size="32"></d-avatar>`,
      mobile: `<m-avatar name="Lin Chen" size="44"></m-avatar>`,
    },
    props: [
      p('name', 'string', "''", '姓名，用于首字母与色调', 'Name for initials and tint'),
      p('src', 'string', "''", '可选头像图片', 'Optional image source'),
      p('size', 'number', '32 / 44', '直径（桌面/移动）', 'Diameter (desktop/mobile)'),
      p('status', "'online' | 'away' | 'busy' | 'offline'", "''", '在线状态点', 'Presence dot'),
    ],
    a11y: {
      zh: ['角色为 img，并提供姓名标签', '状态点不单独承载必要信息'],
      en: ['Exposed as img with the person’s name', 'Presence dot never carries essential information alone'],
    },
  },
  {
    id: 'search-field',
    name: 'Search field',
    tag: 'd-search-field',
    platform: 'desktop',
    zh: '工具栏内的搜索入口，右侧提示全局快捷键。',
    en: 'The search entry inside a toolbar, hinting at the global shortcut on the right.',
    keywords: 'search field find filter shortcut command',
    code: {
      desktop: `<d-search-field placeholder="Search projects" shortcut="⌘K"></d-search-field>`,
    },
    props: [
      p('value', 'string', "''", '查询内容', 'Query value'),
      p('placeholder', 'string', "'Search'", '占位提示', 'Placeholder'),
      p('shortcut', 'string', "''", '右侧快捷键提示', 'Shortcut hint on the right'),
    ],
    a11y: {
      zh: ['输入框有明确 aria-label', '快捷键提示只是视觉辅助，操作仍可点击'],
      en: ['The input has an explicit aria-label', 'The shortcut hint is visual only; the field remains clickable'],
    },
  },
  {
    id: 'command-palette',
    name: 'Command palette',
    tag: 'd-command-palette',
    platform: 'desktop',
    zh: '640px 居中面板，30px 模糊背景，方向键与 Enter 完成一切。',
    en: 'A centered 640px panel over a 30px blur, driven entirely by arrows and Enter.',
    keywords: 'command palette search quick open keyboard ⌘k',
    code: {
      desktop: `<d-command-palette\n  open\n  .items=\${commands}\n  placeholder="Search commands"\n></d-command-palette>`,
    },
    props: [
      p('open', 'boolean', 'false', '控制显示', 'Control visibility'),
      p('items', 'CommandItem[]', '[]', '命令与分组', 'Commands with groups'),
      p('placeholder', 'string', "'Search…'", '输入占位', 'Input placeholder'),
    ],
    a11y: {
      zh: ['打开后聚焦搜索框，Esc 关闭', '结果使用 listbox/option 语义并跟随高亮'],
      en: ['Focus moves to the search field on open; Esc closes', 'Results use listbox/option semantics with active highlighting'],
    },
  },
  {
    id: 'context-menu',
    name: 'Context menu',
    tag: 'd-context-menu',
    platform: 'desktop',
    zh: '按指针位置出现的短菜单，危险操作固定为红色。',
    en: 'A short menu at the pointer, with destructive actions always in red.',
    keywords: 'context menu right click actions danger',
    code: {
      desktop: `<d-context-menu\n  open\n  .x=\${x}\n  .y=\${y}\n  .items=\${[\n    { id: 'open', label: 'Open', shortcut: '↵' },\n    { separator: true },\n    { id: 'delete', label: 'Delete', danger: true },\n  ]}\n></d-context-menu>`,
    },
    props: [
      p('open', 'boolean', 'false', '控制显示', 'Control visibility'),
      p('x / y', 'number', '0', '视口坐标，自动收进边界', 'Viewport coordinates, clamped to edges'),
      p('items', 'MenuItem[]', '[]', '菜单项、分隔符与快捷键', 'Items, separators and shortcuts'),
    ],
    a11y: {
      zh: ['menu/menuitem 语义，方向键移动、Esc 关闭', '点击外部关闭并释放焦点'],
      en: ['menu/menuitem semantics with arrow keys and Esc', 'Outside clicks close and release focus'],
    },
  },
  {
    id: 'sidebar',
    name: 'Sidebar',
    tag: 'd-sidebar',
    platform: 'desktop',
    zh: '248px 分组导航，选中项左侧有 2px 强调条。',
    en: '248px grouped navigation with a 2px accent indicator on the selected item.',
    keywords: 'sidebar navigation nav collapsed groups',
    code: {
      desktop: `<d-sidebar\n  selected="overview"\n  .sections=\${sections}\n></d-sidebar>`,
    },
    props: [
      p('sections', 'SidebarSection[]', '[]', '分组与条目', 'Groups and items'),
      p('selected', 'string', "''", '当前条目 id', 'Selected item id'),
      p('collapsed', 'boolean', 'false', '折叠为 72px 图标栏', 'Collapse to a 72px icon rail'),
    ],
    a11y: {
      zh: ['使用 nav 与 aria-current="page"', '折叠后仍保留 title 提示与 32px 命中高度'],
      en: ['Uses nav with aria-current="page"', 'Collapsed items keep title hints and 32px targets'],
    },
  },
  {
    id: 'toolbar',
    name: 'Toolbar',
    tag: 'd-toolbar',
    platform: 'desktop',
    zh: '52px 顶栏：标题、搜索、操作与头像共用一条发丝线。',
    en: 'A 52px top bar where title, search, actions and avatar share one hairline.',
    keywords: 'toolbar header top bar actions avatar search',
    code: {
      desktop: `<d-toolbar title="Projects" subtitle="24 active">\n  <d-search-field slot="search" shortcut="⌘K"></d-search-field>\n  <d-button slot="actions" variant="primary" size="sm">New</d-button>\n</d-toolbar>`,
    },
    props: [
      p('title', 'string', "''", '主标题', 'Primary title'),
      p('subtitle', 'string', "''", '次级说明', 'Secondary line'),
      p('slots', 'start | search | actions | avatar', '—', '四个对齐区域', 'Four aligned regions'),
    ],
    a11y: {
      zh: ['标题使用真实文本而不是图片', '工具栏分隔线只做视觉分层，不进入语义'],
      en: ['Titles are real text, not images', 'Hairline separators are purely visual'],
    },
  },
  {
    id: 'nav-bar',
    name: 'Nav bar',
    tag: 'm-nav-bar',
    platform: 'mobile',
    zh: '44px 导航栏，大标题 34px，滚动 24px 后收起为居中标题。',
    en: 'A 44px bar with a 34px large title that collapses into a centered title after 24px of scroll.',
    keywords: 'mobile navbar navigation large title back',
    code: {
      mobile: `<m-nav-bar title="Library" back-label="Home" large-title>\n  <d-badge slot="actions" tone="info">New</d-badge>\n</m-nav-bar>`,
    },
    props: [
      p('title', 'string', "''", '当前页面标题', 'Current page title'),
      p('back-label', 'string', "''", '返回上级的标签', 'Label for the back target'),
      p('large-title', 'boolean', 'false', '启用 34px 大标题与收起', 'Enable the 34px title and collapse'),
    ],
    a11y: {
      zh: ['栏高 44pt，返回按钮有完整标签', '收起只改变视觉，不改变文档顺序'],
      en: ['44pt bar height with a fully labeled back button', 'Collapse is visual only and preserves document order'],
    },
  },
  {
    id: 'tab-bar',
    name: 'Tab bar',
    tag: 'm-tab-bar',
    platform: 'mobile',
    zh: '49px 底部导航，顶部发丝线、安全区自动留白。',
    en: 'A 49px bottom navigation with a top hairline and automatic safe-area padding.',
    keywords: 'mobile tabbar bottom navigation tabs safe area',
    code: {
      mobile: `<m-tab-bar\n  .items=\${[{ id: 'home', label: 'Home', icon: 'home' }, { id: 'search', label: 'Search', icon: 'search' }]}\n  value="home"\n></m-tab-bar>`,
    },
    props: [
      p('items', 'TabBarItem[]', '[]', '图标、标签与角标', 'Icons, labels and badges'),
      p('value', 'string', "''", '当前标签', 'Active tab'),
    ],
    a11y: {
      zh: ['tablist/tab 语义与选中态', '图标下方的文字始终可见'],
      en: ['tablist/tab semantics with a selected state', 'Labels stay visible under every icon'],
    },
  },
  {
    id: 'list-cell',
    name: 'List cell',
    tag: 'm-list-cell',
    platform: 'mobile',
    zh: '56 / 64pt 行高，分隔线从 16px 处内缩；m-list-section 分组标题可折叠。',
    en: '56/64pt rows with dividers inset 16px; m-list-section group headers can collapse.',
    keywords: 'mobile list cell row settings chevron collapsible group section',
    code: {
      mobile: `<m-list-cell\n  title="Wi-Fi"\n  subtitle="Acme Office"\n  value="Connected"\n  chevron\n  interactive\n></m-list-cell>`,
    },
    props: [
      p('title', 'string', "''", '主文字', 'Primary text'),
      p('subtitle', 'string', "''", '次级说明', 'Secondary text'),
      p('value', 'string', "''", '右侧值', 'Trailing value'),
      p('chevron', 'boolean', 'false', '显示右箭头', 'Show the chevron'),
      p('large', 'boolean', 'false', '使用 64pt 行高', 'Use the 64pt row height'),
      p('m-list-section collapsible', 'boolean', 'false', '分组标题可展开/收起', 'Make the group header expandable/collapsible'),
      p('m-list-section open', 'boolean', 'true', '受控展开状态', 'Controlled expanded state of the group'),
    ],
    a11y: {
      zh: ['可交互时暴露 button 角色与键盘触发', '分组折叠头是原生按钮，带 aria-expanded/aria-controls'],
      en: ['Interactive cells expose a button role and keyboard activation', 'Collapsible group headers are native buttons with aria-expanded/aria-controls'],
    },
  },
  {
    id: 'action-sheet',
    name: 'Action sheet',
    tag: 'm-action-sheet',
    platform: 'mobile',
    zh: '从底部升起的操作列表，取消按钮单独成组。',
    en: 'An action list rising from the bottom, with Cancel grouped separately.',
    keywords: 'mobile action sheet bottom actions cancel',
    code: {
      mobile: `<m-action-sheet\n  open\n  title="Project"\n  message="Choose an action"\n  .items=\${[{ id: 'duplicate', label: 'Duplicate' }, { id: 'delete', label: 'Delete', danger: true }]}\n></m-action-sheet>`,
    },
    props: [
      p('open', 'boolean', 'false', '控制显示', 'Control visibility'),
      p('items', 'ActionSheetItem[]', '[]', '操作项，可标记危险', 'Actions with optional danger'),
      p('title / message', 'string', "''", '顶部说明', 'Header copy'),
    ],
    a11y: {
      zh: ['遮罩点击与取消按钮均可关闭', '危险项使用红色文字但仍保持整行命中'],
      en: ['Scrim clicks and Cancel both dismiss', 'Destructive items use red text without shrinking the target'],
    },
  },
  {
    id: 'search-bar',
    name: 'Search bar',
    tag: 'm-search-bar',
    platform: 'mobile',
    zh: '36px 圆角搜索框，聚焦时展开可选的取消按钮。',
    en: 'A 36px rounded search field with an optional Cancel action while editing.',
    keywords: 'mobile search bar find filter cancel',
    code: {
      mobile: `<m-search-bar placeholder="Search messages" show-cancel></m-search-bar>`,
    },
    props: [
      p('value', 'string', "''", '查询内容', 'Query'),
      p('placeholder', 'string', "'Search'", '占位文字', 'Placeholder'),
      p('show-cancel', 'boolean', 'false', '显示取消按钮', 'Show the Cancel action'),
    ],
    a11y: {
      zh: ['输入框有可读标签，清除按钮独立可聚焦', '取消按钮高度保持 44pt'],
      en: ['The input is labeled and the clear button is independently focusable', 'Cancel keeps a 44pt target'],
    },
  },
  {
    id: 'alert',
    name: 'Alert',
    tag: 'm-alert',
    platform: 'mobile',
    zh: '270px 系统式警告框，最多两个操作，危险项为红色。',
    en: 'A 270px system-style alert with at most two actions and a red destructive choice.',
    keywords: 'mobile alert dialog confirm warning',
    code: {
      mobile: `<m-alert\n  open\n  title="Delete project?"\n  message="This cannot be undone."\n  .actions=\${[{ id: 'cancel', label: 'Cancel' }, { id: 'delete', label: 'Delete', danger: true }]}\n></m-alert>`,
    },
    props: [
      p('open', 'boolean', 'false', '控制显示', 'Control visibility'),
      p('title / message', 'string', "''", '标题与说明', 'Title and message'),
      p('actions', 'AlertAction[]', '[]', '最多两个操作', 'Up to two actions'),
    ],
    a11y: {
      zh: ['role="alertdialog" 与 aria-modal', '操作按钮等宽，危险项不只是颜色区分'],
      en: ['role="alertdialog" with aria-modal', 'Actions share equal width and danger is labeled, not color-only'],
    },
  },
  {
    id: 'swipe-action',
    name: 'Swipe action',
    tag: 'm-swipe-action',
    platform: 'mobile',
    zh: '左滑露出删除与更多，超过 30% 才吸附展开，否则回弹。',
    en: 'Swipe left to reveal Delete and More; past a 30% threshold it snaps open, otherwise it rebounds.',
    keywords: 'mobile swipe actions delete row gesture',
    code: {
      mobile: `<m-swipe-action\n  .actions=\${[{ id: 'delete', label: 'Delete' }]}\n>\n  <m-list-cell title="Design review" chevron></m-list-cell>\n</m-swipe-action>`,
    },
    props: [
      p('actions', 'SwipeActionItem[]', '[]', '滑出的操作', 'Revealed actions'),
      p('disabled', 'boolean', 'false', '禁用滑动手势', 'Disable the swipe gesture'),
    ],
    a11y: {
      zh: ['操作按钮在展开后才进入 Tab 顺序', '纵向滚动优先，避免误触'],
      en: ['Action buttons enter tab order only when open', 'Vertical scrolling wins over horizontal intent'],
    },
  },
];

const variantSets: Record<string, RegistryVariant[]> = {
  button: [
    { id: 'default', zh: '默认', en: 'Default' },
    { id: 'states', zh: '状态', en: 'States' },
  ],
  progress: [
    { id: 'line', zh: '线性', en: 'Line' },
    { id: 'ring', zh: '环形', en: 'Ring' },
  ],
  skeleton: [
    { id: 'text', zh: '文本', en: 'Text' },
    { id: 'card', zh: '卡片', en: 'Card' },
    { id: 'form', zh: '表单', en: 'Form' },
  ],
  table: [
    { id: 'default', zh: '基础', en: 'Basic' },
    { id: 'sort-filter', zh: '排序筛选', en: 'Sort · filter' },
    { id: 'fixed', zh: '固定列', en: 'Fixed columns' },
    { id: 'tree-expand', zh: '树形展开', en: 'Tree · expand' },
    { id: 'expandable', zh: '可展开行', en: 'Expandable rows' },
    { id: 'editable', zh: '可编辑', en: 'Editable' },
    { id: 'virtual', zh: '虚拟滚动', en: 'Virtual' },
    { id: 'remote', zh: '远程分页', en: 'Remote pages' },
    { id: 'columns', zh: '列设置', en: 'Columns' },
    { id: 'grouped', zh: '多级表头', en: 'Grouped header' },
    { id: 'states', zh: '状态', en: 'States' },
  ],
  tabs: [
    { id: 'default', zh: '线条', en: 'Line' },
    { id: 'card', zh: '卡片', en: 'Card' },
    { id: 'editable', zh: '可编辑', en: 'Editable' },
  ],
  upload: [
    { id: 'default', zh: '列表', en: 'List' },
    { id: 'picture', zh: '图片墙', en: 'Picture wall' },
  ],
  tooltip: [
    { id: 'default', zh: '顶部', en: 'Top' },
    { id: 'placements', zh: '四个方位', en: 'Four placements' },
  ],
  breadcrumbs: [
    { id: 'default', zh: '完整', en: 'Full' },
    { id: 'collapse', zh: '折叠', en: 'Collapsed' },
  ],
  tree: [
    { id: 'default', zh: '基础', en: 'Basic' },
    { id: 'checkable', zh: '勾选', en: 'Checkable' },
  ],
  dialog: [
    { id: 'default', zh: '对话框', en: 'Dialog' },
    { id: 'combo', zh: '弹窗 + 抽屉', en: 'Modal + drawer' },
  ],
  chart: [
    { id: 'line', zh: '折线', en: 'Line' },
    { id: 'area', zh: '面积', en: 'Area' },
    { id: 'bar', zh: '柱状', en: 'Bar' },
    { id: 'pie', zh: '环形', en: 'Pie' },
    { id: 'stacked', zh: '堆叠', en: 'Stacked' },
    { id: 'scatter', zh: '散点', en: 'Scatter' },
    { id: 'axes', zh: '双轴', en: 'Dual axis' },
    { id: 'states', zh: '状态', en: 'States' },
  ],
};

export const registry: RegistryEntry[] = [...baseRegistry, ...registryAdditions, ...registryPhase2].map((entry) => {
  if (entry.id === 'alert') {
    return {
      ...entry,
      tag: 'd-alert / m-alert',
      platform: 'both' as const,
      zh: '四条语义色提示，可关闭；移动端为 270px 系统式警告框。',
      en: 'Four semantic tones with dismiss on desktop, and a 270px system alert on mobile.',
      code: {
        desktop: `<d-alert tone="warning" title="Unsaved changes" description="Save before leaving this page." closable></d-alert>`,
        mobile: entry.code.mobile,
      },
      props: [
        p('tone', "'info' | 'success' | 'warning' | 'danger'", "'info'", '语义色（桌面）', 'Semantic tone (desktop)'),
        p('title / message', 'string', "''", '标题与说明', 'Title and message'),
        p('description', 'string', "''", '桌面端补充说明', 'Desktop supporting copy'),
        p('closable', 'boolean', 'false', '显示关闭按钮（桌面）', 'Show a close button (desktop)'),
        p('open', 'boolean', 'true', '控制显示（桌面）', 'Control visibility (desktop)'),
        p('actions', 'AlertAction[]', '[]', '移动端最多两个操作', 'Up to two mobile actions'),
      ],
      a11y: {
        zh: ['桌面使用 role="status"，移动使用 role="alertdialog"', '危险项由文字与颜色共同表达'],
        en: ['role="status" on desktop and role="alertdialog" on mobile', 'Danger is expressed by text as well as color'],
      },
      category: 'essentials',
      variants: entry.variants ?? variantSets.alert,
    };
  }
  return { ...entry, variants: entry.variants ?? variantSets[entry.id] };
});

export const byId = (id: string): RegistryEntry | undefined => registry.find((entry) => entry.id === id);

export const desktopEntries = registry.filter((entry) => entry.platform !== 'mobile');
export const mobileEntries = registry.filter((entry) => entry.platform !== 'desktop');
