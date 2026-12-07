import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import type { DemoProps } from './demos';
import { showToast } from '../lib/feedback';

const c = (locale: string, zh: string, en: string): string => (locale === 'zh' ? zh : en);

type DetailHandler = (detail: Record<string, unknown>, event: Event) => void;

function useDetails<T extends HTMLElement>(handlers: Record<string, DetailHandler>) {
  const ref = useRef<T>(null);
  const saved = useRef(handlers);
  saved.current = handlers;
  const key = Object.keys(handlers).join('|');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const listeners = Object.entries(saved.current).map(([name, handler]) => {
      const listener = (event: Event) => handler((event as CustomEvent).detail as Record<string, unknown>, event);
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

function Wide({ children }: { children: ReactNode }) {
  return (
    <div className="demo-stack" style={{ width: '100%', maxWidth: 840, margin: '0 auto' }}>
      {children}
    </div>
  );
}

function MobilePage({ children }: { children: ReactNode }) {
  return <div className="m-page">{children}</div>;
}

const demoImage = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a5cff"/><stop offset="1" stop-color="#22c3a6"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><circle cx="150" cy="120" r="86" fill="#ffffff" opacity=".16"/><circle cx="520" cy="300" r="120" fill="#ffffff" opacity=".12"/><path d="M0 300 160 210 320 250 480 160 640 210V360H0Z" fill="#ffffff" opacity=".18"/><text x="36" y="62" fill="#fff" font-family="Inter, sans-serif" font-size="26" font-weight="600">Workspace analytics</text><text x="36" y="92" fill="#fff" opacity=".8" font-family="Inter, sans-serif" font-size="14">Last 30 days · live preview</text></svg>',
)}`;

const cityOptionsFor = (locale: string) => [
  { value: 'berlin', label: c(locale, '柏林', 'Berlin'), description: c(locale, '德国', 'Germany') },
  { value: 'bergen', label: c(locale, '卑尔根', 'Bergen'), description: c(locale, '挪威', 'Norway') },
  { value: 'boston', label: c(locale, '波士顿', 'Boston'), description: c(locale, '美国', 'United States') },
  { value: 'bristol', label: c(locale, '布里斯托', 'Bristol'), description: c(locale, '英国', 'United Kingdom') },
];

const regionOptionsFor = (locale: string) => [
  {
    value: 'eu',
    label: c(locale, '欧洲', 'Europe'),
    children: [
      { value: 'de', label: c(locale, '德国', 'Germany'), children: [{ value: 'ber', label: c(locale, '柏林', 'Berlin') }] },
      { value: 'no', label: c(locale, '挪威', 'Norway'), children: [{ value: 'bgo', label: c(locale, '卑尔根', 'Bergen') }] },
    ],
  },
  {
    value: 'us',
    label: c(locale, '北美', 'North America'),
    children: [{ value: 'us-east', label: c(locale, '美国东部', 'US East'), children: [{ value: 'nyc', label: c(locale, '纽约', 'New York') }] }],
  },
];

const workspaceOptionsFor = (locale: string) => [
  {
    id: 'acme',
    label: c(locale, 'Acme 公司', 'Acme Inc.'),
    children: [
      { id: 'design', label: c(locale, '设计', 'Design') },
      { id: 'engineering', label: c(locale, '工程', 'Engineering'), children: [{ id: 'platform', label: c(locale, '平台', 'Platform') }] },
    ],
  },
  { id: 'personal', label: c(locale, '个人空间', 'Personal'), children: [{ id: 'side-project', label: c(locale, '副业项目', 'Side project') }] },
];

const mentionOptionsFor = (locale: string) => [
  { id: 'lin', label: 'Lin Chen', description: c(locale, '设计负责人', 'Design lead') },
  { id: 'maya', label: 'Maya Ortiz', description: c(locale, '产品', 'Product') },
  { id: 'kenji', label: 'Kenji Sato', description: c(locale, '工程', 'Engineering') },
];

const people = [
  { name: 'Lin Chen' },
  { name: 'Maya Ortiz' },
  { name: 'Kenji Sato' },
  { name: 'Ana Silva' },
  { name: 'Ben Park' },
  { name: 'Sofia Alvarez' },
  { name: 'Noah Williams' },
  { name: 'Ivy Zhang' },
  { name: 'Owen Rossi' },
  { name: 'Zoe Martin' },
  { name: 'Leo Fischer' },
  { name: 'Mina Kaur' },
];

const DesktopAutoCompleteDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('Ber');
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setValue(String(detail.value ?? '')) });
  return (
    <Stack>
      <d-autocomplete
        ref={ref}
        label={c(locale, '城市', 'City')}
        placeholder={c(locale, '输入城市名…', 'Start typing a city…')}
        hint={c(locale, '输入 Ber 试试柏林、卑尔根或波士顿。', 'Type “B” to try Berlin, Bergen or Boston.')}
        options={cityOptionsFor(locale)}
        value={value}
      ></d-autocomplete>
      <p className="demo-note">{c(locale, `当前值：${value}`, `Current value: ${value}`)}</p>
    </Stack>
  );
};

const DesktopInputNumberDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [seats, setSeats] = useState(3);
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setSeats(Number(detail.value ?? 0)) });
  return (
    <Stack>
      <d-input-number
        ref={ref}
        label={c(locale, '席位数量', 'Seats')}
        value={seats}
        min={1}
        max={20}
        unit={c(locale, '个', 'seats')}
        hint={c(locale, '1–20，按 1 递增。', '1–20, in steps of one.')}
      ></d-input-number>
      <d-input-number
        label={c(locale, '预算', 'Budget')}
        value={1280}
        min={0}
        max={5000}
        step={10}
        unit="USD"
        invalid
        hint={c(locale, '预算不能低于当前用量。', 'Budget cannot be below current usage.')}
      ></d-input-number>
      <p className="demo-note">{c(locale, `已选 ${seats} 个席位`, `${seats} seats selected`)}</p>
    </Stack>
  );
};

const DesktopCascaderDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState(['eu', 'de', 'ber']);
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setValue((detail.value as string[]) ?? []) });
  return (
    <Stack>
      <d-cascader
        ref={ref}
        label={c(locale, '办公地点', 'Office region')}
        options={regionOptionsFor(locale)}
        value={value}
      ></d-cascader>
      <p className="demo-note">
        {c(locale, `路径：${value.join(' / ') || '未选择'}`, `Path: ${value.join(' / ') || 'none'}`)}
      </p>
    </Stack>
  );
};

const DesktopTreeSelectDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('design');
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setValue(String(detail.value ?? '')) });
  return (
    <Stack>
      <d-tree-select
        ref={ref}
        label={c(locale, '归属工作区', 'Workspace')}
        options={workspaceOptionsFor(locale)}
        value={value}
      ></d-tree-select>
      <p className="demo-note">{c(locale, `选中节点：${value}`, `Selected node: ${value}`)}</p>
    </Stack>
  );
};

const DesktopColorPickerDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('#5b4bdc');
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setValue(String(detail.value ?? '')) });
  return (
    <Stack>
      <d-color-picker ref={ref} label={c(locale, '强调色', 'Accent color')} value={value}></d-color-picker>
      <p className="demo-note">{c(locale, `当前色值：${value}`, `Current hex: ${value}`)}</p>
    </Stack>
  );
};

const DesktopMentionsDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('');
  const ref = useDetails<HTMLElement>({
    'd-input': (detail) => setValue(String(detail.value ?? '')),
    'd-change': (detail) => setValue(String(detail.value ?? '')),
  });
  return (
    <Stack>
      <d-mentions
        ref={ref}
        label={c(locale, '评论', 'Comment')}
        placeholder={c(locale, '输入 @ 提及成员…', 'Type @ to mention someone…')}
        options={mentionOptionsFor(locale)}
        value={value}
      ></d-mentions>
      <p className="demo-note">
        {c(locale, `字数：${value.length}`, `Characters: ${value.length}`)}
      </p>
    </Stack>
  );
};

const DesktopFormDemo: ComponentType<DemoProps> = ({ locale }) => (
  <d-form layout="horizontal" label-width={112}>
    <d-form-item label={c(locale, '工作区名称', 'Workspace name')} required hint={c(locale, '仅限小写字母与连字符。', 'Lowercase letters and hyphens only.')}>
      <d-input value="acme-design" placeholder="acme-design"></d-input>
    </d-form-item>
    <d-form-item label={c(locale, '席位', 'Seats')} required>
      <d-input-number value={6} min={1} max={50}></d-input-number>
    </d-form-item>
    <d-form-item label={c(locale, '账单邮箱', 'Billing email')} error={c(locale, '该邮箱已被其他工作区使用。', 'This email is already used by another workspace.')}>
      <d-input value="billing@acme.com" invalid></d-input>
    </d-form-item>
    <d-form-item label=" ">
      <d-button variant="primary" onClick={() => showToast(c(locale, '设置已保存', 'Settings saved'), 'success')}>{c(locale, '保存设置', 'Save settings')}</d-button>
    </d-form-item>
  </d-form>
);

const initialListItemsFor = (locale: string) => [
  { id: '1', title: c(locale, '设计令牌 v5.1', 'Design tokens v5.1'), description: c(locale, 'Maya 更新了 42 个令牌', 'Maya updated 42 tokens'), meta: c(locale, '2 小时前', '2h ago'), avatar: 'Maya Ortiz', actions: [{ id: 'open', label: c(locale, '打开', 'Open') }] },
  { id: '2', title: c(locale, '分析边缘推广', 'Analytics edge rollout'), description: c(locale, 'Kenji 已发布到 3 个区域', 'Kenji shipped to 3 regions'), meta: c(locale, '4 小时前', '4h ago'), avatar: 'Kenji Sato', actions: [{ id: 'open', label: c(locale, '打开', 'Open') }, { id: 'mute', label: c(locale, '静音', 'Mute') }] },
  { id: '3', title: c(locale, '账单门户评审', 'Billing portal review'), description: c(locale, 'Ana 请求修改', 'Ana requested changes'), meta: c(locale, '1 天前', '1d ago'), avatar: 'Ana Silva', actions: [{ id: 'open', label: c(locale, '打开', 'Open') }] },
];

const DesktopListDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [items, setItems] = useState(() => initialListItemsFor(locale));
  const [expanded, setExpanded] = useState<string[]>(['2']);
  const [loadingMore, setLoadingMore] = useState(false);
  const ref = useDetails<HTMLElement>({
    'd-action': (detail) => {
      const action = detail.action as { id?: string; label?: string } | undefined;
      showToast(c(locale, `已执行：${action?.label ?? ''}`, `Ran: ${action?.label ?? ''}`), action?.id === 'mute' ? 'danger' : 'neutral');
    },
    'd-expand': (detail) => setExpanded((detail.expandedKeys as string[]) ?? []),
    'd-load-more': () => {
      if (loadingMore) return;
      setLoadingMore(true);
      window.setTimeout(() => {
        setItems((list) => [
          ...list,
          {
            id: String(list.length + 1),
            title: c(locale, '新的审计记录', 'New audit entry'),
            description: c(locale, 'Sofia 刚刚完成发布', 'Sofia just completed a release'),
            meta: c(locale, '刚刚', 'Just now'),
            avatar: 'Sofia Alvarez',
            actions: [{ id: 'open', label: c(locale, '查看', 'Open') }],
          },
        ]);
        setLoadingMore(false);
      }, 650);
    },
  });
  return (
    <Wide>
      <d-list
        ref={ref}
        data-testid="list-expandable"
        items={items}
        expandable
        expandedKeys={expanded}
        rowExpandable={(item: { id: string }) => item.id !== '3'}
        expandRender={(item: { title: string; description?: string; meta?: string }) =>
          c(
            locale,
            `${item.title} 的详情：${item.description ?? ''} ${item.meta ?? ''}`,
            `Details for ${item.title}: ${item.description ?? ''} ${item.meta ?? ''}`,
          )
        }
        loadable
        loading-more={loadingMore}
        load-text={c(locale, '加载更多', 'Load more')}
      ></d-list>
      <p className="demo-note">
        {c(
          locale,
          '单条记录用 d-list 的 expandable 展开详情（末条不可展开）；整组区块折叠请使用 d-collapse。',
          'Use d-list expandable for per-item details (the last item cannot expand); use d-collapse for whole collapsible sections.',
        )}
      </p>
    </Wide>
  );
};

const DesktopCollapseDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [active, setActive] = useState(['billing']);
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setActive((detail.keys as string[]) ?? []) });
  return (
    <Stack>
      <d-collapse
        ref={ref}
        active-keys={active}
        items={[
          { id: 'billing', title: c(locale, '账单与发票', 'Billing & invoices'), content: c(locale, '发票在每月 1 日自动开具，可在账单页下载 PDF。', 'Invoices are issued on the 1st and can be downloaded as PDF from the billing page.'), extra: c(locale, '每月', 'Monthly') },
          { id: 'security', title: c(locale, '安全与登录', 'Security & sign-in'), content: c(locale, '支持通行密钥、双重验证与单点登录。', 'Passkeys, two-factor authentication and SSO are supported.') },
          { id: 'tokens', title: c(locale, 'API 令牌', 'API tokens'), content: c(locale, '令牌仅在创建时显示一次。', 'Tokens are shown once at creation time.'), disabled: true },
        ]}
      ></d-collapse>
      <p className="demo-note">{c(locale, `展开：${active.join(', ') || '无'}`, `Open: ${active.join(', ') || 'none'}`)}</p>
    </Stack>
  );
};

const DesktopCarouselDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [index, setIndex] = useState(0);
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setIndex(Number(detail.index ?? 0)) });
  return (
    <Wide>
      <d-carousel
        ref={ref}
        index={index}
        autoplay-interval={6500}
        items={[
          { id: '1', eyebrow: c(locale, '新功能', 'New'), title: c(locale, '设计令牌 5.1', 'Design tokens 5.1'), description: c(locale, '深浅主题与品牌色在同一套变量里切换。', 'Light, dark and brand switching from one variable set.') },
          { id: '2', eyebrow: c(locale, '性能', 'Performance'), title: c(locale, '更快的首屏', 'Faster first paint'), description: c(locale, '文档站按需加载每个示例。', 'The docs site loads each demo on demand.') },
          { id: '3', eyebrow: c(locale, '协作', 'Teams'), title: c(locale, '评论与提及', 'Comments & mentions'), description: c(locale, '在组件页直接讨论细节。', 'Discuss details right on the component page.') },
        ]}
      ></d-carousel>
      <p className="demo-note">{c(locale, `第 ${index + 1} 张，共 3 张`, `Slide ${index + 1} of 3`)}</p>
    </Wide>
  );
};

const DesktopImageDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <d-image src={demoImage} alt={c(locale, '工作区分析封面', 'Workspace analytics cover')} width="100%" height="230px" preview></d-image>
    <p className="demo-note center">{c(locale, '点击图片进入全屏预览，Esc 关闭。', 'Click the image to preview full screen; Esc closes.')}</p>
  </Wide>
);

const DesktopQrcodeDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Row>
    <d-qrcode value="https://acme.design/invite/8f3k" size={140} label={c(locale, '扫码加入', 'Scan to join')} caption={c(locale, '邀请 24 小时后失效', 'Invite expires in 24 hours')}></d-qrcode>
  </Row>
);

const DesktopWatermarkDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <d-watermark text={c(locale, 'Acme · 机密', 'Acme · Confidential')} gap={30} rotate={-18} opacity={0.09}>
      <div style={{ padding: 24, minHeight: 200, border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-card)', background: 'var(--ui-color-surface)' }}>
        <strong style={{ fontSize: 14 }}>{c(locale, '季度收入报告', 'Quarterly revenue report')}</strong>
        <p className="demo-note" style={{ marginTop: 8 }}>
          {c(locale, '水印平铺在内容之上，不影响选择与阅读。', 'The watermark tiles above the content without blocking selection or reading.')}
        </p>
      </div>
    </d-watermark>
  </Wide>
);

const DesktopCalendarDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState('2026-03-14');
  const [view, setView] = useState<'month' | 'week'>('month');
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setValue(String(detail.date ?? detail.value ?? value)),
    'd-view': (detail) => setView(detail.view === 'week' ? 'week' : 'month'),
  });
  return (
    <Wide>
      <d-calendar
        ref={ref}
        value={value}
        view={view}
        month-label={c(locale, '月', 'Month')}
        week-label={c(locale, '周', 'Week')}
        today-label={c(locale, '今天', 'Today')}
        locale={locale === 'zh' ? 'zh-CN' : 'en-US'}
        events={[
          { id: 'e1', date: '2026-03-10', title: c(locale, '设计评审', 'Design review'), tone: 'accent' },
          { id: 'e2', date: '2026-03-14', title: c(locale, '发布 5.1', 'Ship 5.1'), tone: 'success' },
          { id: 'e3', date: '2026-03-18', title: c(locale, '团队同步', 'Team sync'), tone: 'warning' },
        ]}
      ></d-calendar>
      <p className="demo-note">{c(locale, `选中：${value}`, `Selected: ${value}`)}</p>
    </Wide>
  );
};

const DesktopMenuDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [selected, setSelected] = useState('overview');
  const ref = useDetails<HTMLElement>({ 'd-select': (detail) => setSelected(String(detail.key ?? detail.id ?? '')) });
  return (
    <Wide>
      <div style={{ width: 268 }}>
        <d-menu
          ref={ref}
          selected-key={selected}
          items={[
            { id: 'overview', label: c(locale, '总览', 'Overview'), icon: 'home' },
            { id: 'projects', label: c(locale, '项目', 'Projects'), icon: 'folder', badge: '12' },
            {
              id: 'team',
              label: c(locale, '团队', 'Team'),
              icon: 'users',
              children: [
                { id: 'members', label: c(locale, '成员', 'Members') },
                { id: 'roles', label: c(locale, '角色', 'Roles') },
              ],
            },
            { id: 'analytics', label: c(locale, '分析', 'Analytics'), icon: 'chart' },
            { id: 'settings', label: c(locale, '设置', 'Settings'), icon: 'settings' },
          ]}
        ></d-menu>
      </div>
      <p className="demo-note">{c(locale, `当前：${selected}`, `Selected: ${selected}`)}</p>
    </Wide>
  );
};

const DesktopAnchorDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <div style={{ display: 'grid', gridTemplateColumns: '160px minmax(0, 1fr)', gap: 24 }}>
      <d-anchor
        root="#demo-anchor-scroll"
        offset={8}
        items={[
          { id: 'anchor-intro', label: c(locale, '介绍', 'Introduction') },
          { id: 'anchor-api', label: c(locale, '接口', 'API') },
          { id: 'anchor-a11y', label: c(locale, '可访问性', 'Accessibility') },
        ]}
      ></d-anchor>
      <div id="demo-anchor-scroll" tabIndex={0} style={{ height: 230, overflowY: 'auto', border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-card)', padding: 16 }}>
        <section id="anchor-intro" style={{ minHeight: 140 }}>
          <strong>{c(locale, '介绍', 'Introduction')}</strong>
          <p className="demo-note">{c(locale, '滚动此区域，左侧目录会跟随高亮。', 'Scroll this box and the left rail follows along.')}</p>
        </section>
        <section id="anchor-api" style={{ minHeight: 140 }}>
          <strong>{c(locale, '接口', 'API')}</strong>
          <p className="demo-note">{c(locale, 'items 接收 id 与标签，root 指向滚动容器。', 'items takes ids and labels; root points at the scroller.')}</p>
        </section>
        <section id="anchor-a11y" style={{ minHeight: 140 }}>
          <strong>{c(locale, '可访问性', 'Accessibility')}</strong>
          <p className="demo-note">{c(locale, '当前章节使用 aria-current="location"。', 'The active section uses aria-current="location".')}</p>
        </section>
      </div>
    </div>
  </Wide>
);

const DesktopBackTopDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <div style={{ position: 'relative', height: 210, border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-card)', background: 'var(--ui-color-surface)' }}>
      <div id="demo-backtop-scroll" tabIndex={0} style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
        {Array.from({ length: 8 }).map((_, index) => (
          <p className="demo-note" key={index} style={{ padding: '12px 0', borderBottom: '1px solid var(--ui-color-separator)' }}>
            {c(locale, `日志条目 ${index + 1}`, `Log entry ${index + 1}`)}
          </p>
        ))}
      </div>
      <d-back-top target="#demo-backtop-scroll" threshold={0} contained right={12} bottom={12} label={c(locale, '回到顶部', 'Back to top')}></d-back-top>
    </div>
  </Wide>
);

const DesktopFloatButtonDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Row>
    <d-float-button icon="plus" description={c(locale, '新建项目', 'Create project')} tone="primary" badge={2} onClick={() => showToast(c(locale, '已创建新项目', 'New project created'), 'success')}></d-float-button>
    <d-float-button icon="message" description={c(locale, '联系支持', 'Contact support')} shape="square" onClick={() => showToast(c(locale, '已打开支持会话', 'Support chat opened'))}></d-float-button>
    <d-float-button icon="help" description={c(locale, '帮助中心', 'Help center')} onClick={() => showToast(c(locale, '已打开帮助中心', 'Help center opened'))}></d-float-button>
  </Row>
);

const DesktopAffixDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <div id="demo-affix-scroll" tabIndex={0} style={{ height: 230, overflowY: 'auto', border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-card)' }}>
      <d-affix offset-top={0} root="#demo-affix-scroll">
        <div style={{ padding: '12px 16px', background: 'var(--ui-color-surface-raised)', borderBottom: '1px solid var(--ui-color-border-subtle)', fontWeight: 600, fontSize: 13 }}>
          {c(locale, '筛选与排序', 'Filters & sorting')}
        </div>
      </d-affix>
      <div style={{ padding: 16 }}>
        {Array.from({ length: 9 }).map((_, index) => (
          <p className="demo-note" key={index} style={{ padding: '11px 0', borderBottom: '1px solid var(--ui-color-separator)' }}>
            {c(locale, `项目记录 ${index + 1}`, `Project record ${index + 1}`)}
          </p>
        ))}
      </div>
    </div>
  </Wide>
);

const DesktopPopconfirmDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [note, setNote] = useState(c(locale, '等待操作', 'Waiting for an action'));
  const ref = useDetails<HTMLElement>({
    'd-confirm': () => setNote(c(locale, '已确认删除', 'Deletion confirmed')),
    'd-cancel': () => setNote(c(locale, '已取消', 'Cancelled')),
  });
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}>
      <Row>
        <d-popconfirm title={c(locale, '归档项目？', 'Archive project?')} description={c(locale, '可以随时恢复。', 'You can restore it anytime.')} confirm-text={c(locale, '归档', 'Archive')} cancel-text={c(locale, '取消', 'Cancel')}>
          <d-button variant="secondary">{c(locale, '归档项目', 'Archive project')}</d-button>
        </d-popconfirm>
        <d-popconfirm title={c(locale, '删除工作区？', 'Delete workspace?')} description={c(locale, '该操作无法撤销。', 'This action cannot be undone.')} confirm-text={c(locale, '删除', 'Delete')} cancel-text={c(locale, '取消', 'Cancel')} danger placement="right">
          <d-button variant="danger">{c(locale, '删除工作区', 'Delete workspace')}</d-button>
        </d-popconfirm>
      </Row>
      <p className="demo-note" style={{ marginTop: 12 }}>{note}</p>
    </div>
  );
};

const DesktopNotificationDemo: ComponentType<DemoProps> = ({ locale }) => {
  const ref = useRef<HTMLElement & { push?: (options: Record<string, unknown>) => void }>(null);
  const push = (tone: 'success' | 'warning' | 'danger') => {
    ref.current?.push?.({
      title: tone === 'success' ? c(locale, '部署完成', 'Deploy finished') : tone === 'warning' ? c(locale, '配额即将用尽', 'Quota almost used') : c(locale, '构建失败', 'Build failed'),
      description: tone === 'success' ? c(locale, '生产环境已更新到 build 128。', 'Production is on build 128.') : tone === 'warning' ? c(locale, '本月剩余 8% 的构建分钟数。', '8% of build minutes remain this month.') : c(locale, '依赖安装超时，请重试。', 'Dependency install timed out. Try again.'),
      tone,
      action: c(locale, '查看', 'View'),
    });
  };
  return (
    <Wide>
      <Row>
        <d-button size="sm" variant="primary" onClick={() => push('success')}>{c(locale, '成功通知', 'Success')}</d-button>
        <d-button size="sm" variant="secondary" onClick={() => push('warning')}>{c(locale, '警告通知', 'Warning')}</d-button>
        <d-button size="sm" variant="danger" onClick={() => push('danger')}>{c(locale, '失败通知', 'Error')}</d-button>
      </Row>
      <d-notification ref={ref as React.RefObject<HTMLElement>} inline></d-notification>
      <p className="demo-note">{c(locale, '最多同时三条，悬停暂停计时。', 'Up to three at once; hovering pauses the timer.')}</p>
    </Wide>
  );
};

const DesktopResultDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <d-result status="success" title={c(locale, '付款完成', 'Payment complete')} description={c(locale, '收据已发送到 lin@acme.com。', 'A receipt was sent to lin@acme.com.')}>
      <d-button variant="primary" onClick={() => showToast(c(locale, '已打开收据', 'Receipt opened'))}>{c(locale, '查看收据', 'View receipt')}</d-button>
      <d-button variant="secondary" onClick={() => showToast(c(locale, '已返回项目列表', 'Back to projects'))}>{c(locale, '返回项目', 'Back to projects')}</d-button>
    </d-result>
  </Wide>
);

const DesktopSpinDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <Row>
      <d-spin size={18} label="Loading"></d-spin>
      <span className="demo-note">{c(locale, '小型行内加载', 'Small inline loading')}</span>
    </Row>
    <div style={{ position: 'relative', height: 150, border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-card)', background: 'var(--ui-color-surface)', padding: 16 }}>
      <strong style={{ fontSize: 13 }}>{c(locale, '项目概览', 'Project overview')}</strong>
      <p className="demo-note" style={{ marginTop: 6 }}>{c(locale, '覆盖层保留内容可读性。', 'The overlay keeps content readable.')}</p>
      <d-spin spinning tip={c(locale, '正在刷新数据…', 'Refreshing data…')}></d-spin>
    </div>
  </Stack>
);

const DesktopTourDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(false);
  const ref = useDetails<HTMLElement>({ 'd-close': () => setOpen(false) });
  return (
    <>
      <Stack>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div id="tour-create" style={{ padding: 18, border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-card)', background: 'var(--ui-color-surface)' }}>
            <strong style={{ fontSize: 13 }}>{c(locale, '创建项目', 'Create project')}</strong>
            <p className="demo-note" style={{ marginTop: 4 }}>{c(locale, '引导第一步的目标。', 'Target for the first step.')}</p>
          </div>
          <div id="tour-invite" style={{ padding: 18, border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-card)', background: 'var(--ui-color-surface)' }}>
            <strong style={{ fontSize: 13 }}>{c(locale, '邀请成员', 'Invite teammates')}</strong>
            <p className="demo-note" style={{ marginTop: 4 }}>{c(locale, '引导第二步的目标。', 'Target for the second step.')}</p>
          </div>
        </div>
        <Row>
          <d-button variant="primary" onClick={() => setOpen(true)}>{c(locale, '开始引导', 'Start tour')}</d-button>
          <span className="demo-note">{c(locale, 'Esc 跳过，方向键切换。', 'Esc skips; arrows navigate.')}</span>
        </Row>
      </Stack>
      <d-tour
        ref={ref}
        open={open}
        skip-label={c(locale, '跳过', 'Skip')}
        back-label={c(locale, '上一步', 'Back')}
        next-label={c(locale, '下一步', 'Next')}
        done-label={c(locale, '完成', 'Done')}
        steps={[
          { target: '#tour-create', title: c(locale, '从这里开始', 'Start here'), description: c(locale, '创建第一个项目，模板会自动应用设计令牌。', 'Create your first project and the template applies design tokens.') },
          { target: '#tour-invite', title: c(locale, '一起协作', 'Bring the team'), description: c(locale, '邀请成员后可以分配角色与权限。', 'Invite teammates, then assign roles and permissions.') },
        ]}
      ></d-tour>
    </>
  );
};

const DesktopSpaceDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <d-space size="lg">
      <d-button size="sm" variant="primary" onClick={() => showToast(c(locale, '已保存', 'Saved'), 'success')}>{c(locale, '保存', 'Save')}</d-button>
      <d-button size="sm" variant="secondary" onClick={() => showToast(c(locale, '已取消', 'Cancelled'))}>{c(locale, '取消', 'Cancel')}</d-button>
      <d-button size="sm" variant="tertiary" onClick={() => showToast(c(locale, '已打开预览', 'Preview opened'))}>{c(locale, '预览', 'Preview')}</d-button>
    </d-space>
    <d-space size="sm" direction="vertical">
      <span className="demo-note">{c(locale, '纵向间距 sm（8px）', 'Vertical gap sm (8px)')}</span>
      <span className="demo-note">{c(locale, '第二行与第一行共享同一节奏', 'The second line shares the same rhythm')}</span>
    </d-space>
  </Stack>
);

const DesktopFlexDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <div style={{ border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-card)', background: 'var(--ui-color-surface)', padding: 16 }}>
      <d-flex justify="between" align="center">
        <div>
          <strong style={{ fontSize: 13 }}>{c(locale, '团队成员', 'Team members')}</strong>
          <p className="demo-note">{c(locale, '12 人 · 3 个待处理邀请', '12 people · 3 pending invites')}</p>
        </div>
        <d-button size="sm" variant="primary" onClick={() => showToast(c(locale, '邀请链接已复制', 'Invite link copied'), 'success')}>{c(locale, '邀请', 'Invite')}</d-button>
      </d-flex>
      <d-divider dashed></d-divider>
      <d-flex gap="sm" wrap>
        <d-avatar name="Lin Chen" size={28}></d-avatar>
        <d-avatar name="Maya Ortiz" size={28}></d-avatar>
        <d-avatar name="Kenji Sato" size={28}></d-avatar>
        <d-avatar name="Ana Silva" size={28}></d-avatar>
      </d-flex>
    </div>
  </Wide>
);

const DesktopGridDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <d-grid min-column="170px" gap={12}>
      {[
        [c(locale, '活跃项目', 'Active projects'), '24', '+6'],
        [c(locale, '本周构建', 'Builds this week'), '128', '+12%'],
        [c(locale, '成员', 'Members'), '38', '+3'],
        [c(locale, '存储', 'Storage'), '68%', c(locale, '已用', 'used')],
      ].map(([label, value, hint]) => (
        <div key={label} style={{ padding: 16, border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-card)', background: 'var(--ui-color-surface)' }}>
          <span className="demo-note">{label}</span>
          <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.03em', marginTop: 6 }}>{value}</div>
          <span className="demo-note">{hint}</span>
        </div>
      ))}
    </d-grid>
  </Wide>
);

const DesktopDividerDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <d-divider>{c(locale, '高级设置', 'Advanced settings')}</d-divider>
    <d-divider dashed align="start">{c(locale, '仅管理员可见', 'Admins only')}</d-divider>
    <Row>
      <span className="demo-note">{c(locale, '左侧', 'Left')}</span>
      <d-divider type="vertical"></d-divider>
      <span className="demo-note">{c(locale, '中间', 'Middle')}</span>
      <d-divider type="vertical"></d-divider>
      <span className="demo-note">{c(locale, '右侧', 'Right')}</span>
    </Row>
  </Stack>
);

const transferItemsFor = (locale: string) => [
  { key: 'read', label: c(locale, '读取项目', 'Read projects'), description: c(locale, '查看所有项目数据', 'View all project data') },
  { key: 'write', label: c(locale, '写入项目', 'Write projects'), description: c(locale, '创建和编辑项目', 'Create and edit projects') },
  { key: 'deploy', label: c(locale, '部署', 'Deploy'), description: c(locale, '发布到生产环境', 'Publish to production') },
  { key: 'billing', label: c(locale, '管理账单', 'Manage billing'), description: c(locale, '更新套餐与发票', 'Update plan and invoices') },
  { key: 'audit', label: c(locale, '查看审计日志', 'View audit log'), description: c(locale, '读取安全事件', 'Read security events') },
];

const DesktopTransferDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [value, setValue] = useState(['read', 'write']);
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setValue((detail.value as string[]) ?? []) });
  return (
    <Wide>
      <d-transfer
        ref={ref}
        items={transferItemsFor(locale)}
        value={value}
        left-title={c(locale, '可用权限', 'Available')}
        right-title={c(locale, '已授予', 'Granted')}
        search-placeholder={c(locale, '搜索权限', 'Search permissions')}
        empty-text={c(locale, '没有匹配项', 'No items')}
      ></d-transfer>
      <p className="demo-note">{c(locale, `已选 ${value.length} 项`, `${value.length} permissions granted`)}</p>
    </Wide>
  );
};

const DesktopSplitterDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <d-splitter value={38} min={20} max={72}>
      <div slot="start" style={{ padding: 14, height: '100%', borderRight: '1px solid var(--ui-color-separator)', background: 'var(--ui-color-surface)' }}>
        <strong style={{ fontSize: 12 }}>{c(locale, '文件', 'Files')}</strong>
        {['tokens.json', 'theme.css', 'index.ts', 'chart.ts'].map((name) => (
          <p className="demo-note" key={name} style={{ padding: '7px 0' }}>{name}</p>
        ))}
      </div>
      <div slot="end" style={{ padding: 14, height: '100%', background: 'var(--ui-color-surface)' }}>
        <strong style={{ fontSize: 12 }}>tokens.json</strong>
        <pre className="demo-note" style={{ marginTop: 8, lineHeight: 1.6 }}>{`{\n  "color.primary": "#5b4bdc",\n  "radius.card": "12px",\n  "duration.base": "180ms"\n}`}</pre>
      </div>
    </d-splitter>
  </Wide>
);

const commentItemsFor = (locale: string) => [
  {
    id: 'c1',
    author: 'Maya Ortiz',
    time: c(locale, '2 小时前', '2h ago'),
    content: c(locale, '新的焦点环在明暗两套主题下都清晰可辨，可以发布。', 'The new focus ring reads clearly on both themes. Ship it.'),
    likes: 4,
    replies: [{ id: 'c2', author: 'Lin Chen', time: c(locale, '1 小时前', '1h ago'), content: c(locale, '同意 —— 2px 描边加柔和光晕正合适。', 'Agreed — the 2px outline plus soft ring is exactly right.'), likes: 2 }],
  },
  {
    id: 'c3',
    author: 'Kenji Sato',
    time: c(locale, '40 分钟前', '40m ago'),
    content: c(locale, '一个要求：把按压回弹控制在 120ms 以内，保持利落。', 'One request: keep the press rebound under 120ms so it stays snappy.'),
    likes: 1,
  },
];

const DesktopCommentDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [comments, setComments] = useState(() => commentItemsFor(locale));
  const ref = useDetails<HTMLElement>({
    'd-like': (detail) => {
      const id = String(detail.id ?? '');
      setComments((list) =>
        list.map((item) =>
          item.id === id
            ? { ...item, likes: (item.likes ?? 0) + 1 }
            : { ...item, replies: item.replies?.map((reply) => (reply.id === id ? { ...reply, likes: (reply.likes ?? 0) + 1 } : reply)) },
        ),
      );
    },
    'd-reply': (detail) => showToast(c(locale, `回复 ${String(detail.author ?? '')}`, `Replying to ${String(detail.author ?? '')}`)),
  });
  return (
    <Wide>
      <d-comment
        ref={ref}
        comments={comments}
        reply-label={c(locale, '回复', 'Reply')}
        like-label={c(locale, '点赞', 'Like')}
      ></d-comment>
    </Wide>
  );
};

const DesktopTagDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [tags, setTags] = useState([
    { id: 'tag-1', label: c(locale, '可关闭', 'Removable'), tone: 'default', round: false },
    { id: 'tag-2', label: c(locale, '圆角', 'Rounded'), tone: 'primary', round: true },
  ]);
  const ref = useDetails<HTMLElement>({
    'd-close': (detail, event) => {
      event.preventDefault();
      setTags((list) => list.filter((tag) => tag.id !== String(detail.id ?? '')));
    },
  });
  return (
    <Stack>
      <Row>
        <d-tag tone="primary">{c(locale, '设计', 'Design')}</d-tag>
        <d-tag tone="success" dot>{c(locale, '已上线', 'Live')}</d-tag>
        <d-tag tone="warning">{c(locale, '审核中', 'In review')}</d-tag>
        <d-tag tone="danger">{c(locale, '已阻塞', 'Blocked')}</d-tag>
        <d-tag tone="info">{c(locale, '新', 'New')}</d-tag>
      </Row>
      <div className="demo-row" ref={ref as React.RefObject<HTMLDivElement>}>
        {tags.map((tag) => (
          <d-tag key={tag.id} id={tag.id} tone={tag.tone} round={tag.round} closable>{tag.label}</d-tag>
        ))}
        <d-tag tone="success" bordered>{c(locale, '描边', 'Bordered')}</d-tag>
        <d-tag disabled>{c(locale, '禁用', 'Disabled')}</d-tag>
      </div>
    </Stack>
  );
};

const DesktopAvatarGroupDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Stack>
    <d-avatar-group items={people.slice(0, 5)} max={4} total={12} size={36}></d-avatar-group>
    <d-avatar-group items={people.slice(0, 3)} max={3} size={28}></d-avatar-group>
    <p className="demo-note">{c(locale, '悬停单个头像查看姓名，+N 表示其余成员。', 'Hover an avatar for its name; +N covers the rest.')}</p>
  </Stack>
);

const MobilePickerDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(['ber']);
  const ref = useDetails<HTMLElement>({
    'd-confirm': (detail) => setValue((detail.value as string[]) ?? value),
    'd-cancel': () => setOpen(false),
  });
  return (
    <MobilePage>
      <div className="m-stack">
        <button type="button" onClick={() => setOpen(true)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', minHeight: 48, padding: '0 14px', borderRadius: 12, background: 'var(--ui-color-grouped-surface)', color: 'var(--ui-color-label)' }}>
          <span>{c(locale, '出发城市', 'Departure')}</span>
          <span style={{ color: 'var(--ui-color-label-3)' }}>{value[0] === 'ber' ? c(locale, '柏林', 'Berlin') : value[0] === 'bgo' ? c(locale, '卑尔根', 'Bergen') : c(locale, '波士顿', 'Boston')}</span>
        </button>
        <p className="demo-note">{c(locale, '轻点选择器，底部滚轮会升起。', 'Tap the row to raise the bottom picker.')}</p>
        <m-picker
          ref={ref}
          open={open}
          title={c(locale, '选择城市', 'Choose a city')}
          confirm-text={c(locale, '完成', 'Done')}
          cancel-text={c(locale, '取消', 'Cancel')}
          columns={[{ label: c(locale, '城市', 'City'), options: [{ label: c(locale, '柏林', 'Berlin'), value: 'ber' }, { label: c(locale, '卑尔根', 'Bergen'), value: 'bgo' }, { label: c(locale, '波士顿', 'Boston'), value: 'bos' }] }]}
          value={value}
        ></m-picker>
      </div>
    </MobilePage>
  );
};

const MobilePullRefreshDemo: ComponentType<DemoProps> = ({ locale }) => {
  const ref = useRef<HTMLElement & { finish?: () => void }>(null);
  const [count, setCount] = useState(1);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const listener = () => {
      window.setTimeout(() => {
        setCount((value) => value + 1);
        element.finish?.();
      }, 900);
    };
    element.addEventListener('d-refresh', listener);
    return () => element.removeEventListener('d-refresh', listener);
  }, []);
  return (
    <MobilePage>
      <m-pull-refresh
        ref={ref as React.RefObject<HTMLElement>}
        style={{ height: 420, overflow: 'hidden' }}
        pull-text={c(locale, '下拉刷新', 'Pull to refresh')}
        release-text={c(locale, '松开刷新', 'Release to refresh')}
      >
        <div className="m-stack">
          {Array.from({ length: count + 3 }).map((_, index) => (
            <m-list-cell key={index} title={c(locale, `消息 ${index + 1}`, `Message ${index + 1}`)} subtitle={c(locale, '下拉可刷新列表', 'Pull down to refresh')} chevron></m-list-cell>
          ))}
        </div>
      </m-pull-refresh>
    </MobilePage>
  );
};

const MobileNoticeBarDemo: ComponentType<DemoProps> = ({ locale }) => {
  const ref = useDetails<HTMLElement>({
    'd-click': () => showToast(c(locale, '已打开维护公告详情', 'Maintenance details opened')),
  });
  return (
    <MobilePage>
      <div className="m-stack" ref={ref as React.RefObject<HTMLDivElement>}>
        <m-notice-bar text={c(locale, '今晚 23:00 进行计划维护，预计 15 分钟。', 'Scheduled maintenance tonight at 23:00, about 15 minutes.')} tone="warning" action-text={c(locale, '详情', 'Details')} closable></m-notice-bar>
        <m-notice-bar text={c(locale, '同步完成，所有设备已更新。', 'Sync complete. All devices are up to date.')} tone="success"></m-notice-bar>
        <m-notice-bar text={c(locale, '这是一条较长的公告，开启滚动后会持续横向移动以展示完整内容。', 'This is a longer announcement that scrolls horizontally to reveal the full message.')} marquee></m-notice-bar>
      </div>
    </MobilePage>
  );
};

const indexGroupsFor = (locale: string) => [
  { letter: 'A', items: [{ label: 'Ana Silva', description: c(locale, '产品设计师', 'Product designer') }, { label: 'Ava Chen', description: c(locale, '工程', 'Engineering') }] },
  { letter: 'B', items: [{ label: 'Ben Park', description: c(locale, '平台', 'Platform') }, { label: 'Bella Rossi', description: c(locale, '市场', 'Marketing') }] },
  { letter: 'C', items: [{ label: 'Carlos Mendes', description: c(locale, '支持', 'Support') }] },
  { letter: 'L', items: [{ label: 'Lin Chen', description: c(locale, '设计负责人', 'Design lead') }, { label: 'Leo Fischer', description: c(locale, '工程', 'Engineering') }] },
  { letter: 'M', items: [{ label: 'Maya Ortiz', description: c(locale, '产品', 'Product') }, { label: 'Mina Kaur', description: c(locale, '研究', 'Research') }] },
];

const MobileIndexBarDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [active, setActive] = useState('A');
  const ref = useDetails<HTMLElement>({
    'd-select': (detail) => setActive(String(detail.letter ?? 'A')),
  });
  return (
    <MobilePage>
      <m-index-bar ref={ref} groups={indexGroupsFor(locale)}></m-index-bar>
      <p className="demo-note">{c(locale, `当前分组：${active}`, `Active group: ${active}`)}</p>
    </MobilePage>
  );
};

const MobileStepperDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [tickets, setTickets] = useState(2);
  const [guests, setGuests] = useState(4);
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setTickets(Number(detail.value ?? 0)) });
  return (
    <MobilePage>
      <div className="m-stack">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 12, background: 'var(--ui-color-grouped-surface)' }}>
          <div>
            <strong style={{ fontSize: 14, fontWeight: 500 }}>{c(locale, '门票', 'Tickets')}</strong>
            <p className="demo-note">{c(locale, '每单最多 9 张', 'Up to 9 per order')}</p>
          </div>
          <m-stepper ref={ref} value={tickets} min={1} max={9} label={c(locale, '门票数量', 'Ticket count')}></m-stepper>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 12, background: 'var(--ui-color-grouped-surface)' }}>
          <div>
            <strong style={{ fontSize: 14, fontWeight: 500 }}>{c(locale, '同行人数', 'Guests')}</strong>
            <p className="demo-note">{c(locale, '含儿童', 'Including children')}</p>
          </div>
          <m-stepper value={guests} min={0} max={12} label={c(locale, '同行人数', 'Guest count')} onDChange={(event: Event) => setGuests(Number((event as CustomEvent).detail.value))}></m-stepper>
        </div>
        <p className="demo-note">{c(locale, `合计 ${tickets} 张门票，${guests} 位同行`, `${tickets} tickets, ${guests} guests`)}</p>
      </div>
    </MobilePage>
  );
};

const gridIconsFor = (locale: string) => [
  { label: c(locale, '文件', 'Files'), badge: '3', path: 'M6 3.5h7l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z' },
  { label: c(locale, '照片', 'Photos'), badge: '', path: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 16l5-5 4 4 3-3 4 4' },
  { label: c(locale, '音乐', 'Music'), badge: '', path: 'M9 18V6l10-2v12M9 18a3 3 0 1 1-3-3M19 16a3 3 0 1 1-3-3' },
  { label: c(locale, '钱包', 'Wallet'), badge: '1', path: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M16 14h2' },
  { label: c(locale, '搜索', 'Search'), badge: '', path: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4' },
  { label: c(locale, '设置', 'Settings'), badge: '', path: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3' },
  { label: c(locale, '云盘', 'Cloud'), badge: '', path: 'M7 18a4 4 0 0 1 0-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 18 18z' },
  { label: c(locale, '更多', 'More'), badge: '', path: 'M5 12h.01M12 12h.01M19 12h.01' },
];

const MobileGridDemo: ComponentType<DemoProps> = ({ locale }) => (
  <MobilePage>
    <m-grid columns={4} border square>
      {gridIconsFor(locale).map((item) => (
        <m-grid-item key={item.label} label={item.label} badge={item.badge} onClick={() => showToast(c(locale, `已打开${item.label}`, `Opening ${item.label}`))}>
          <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={item.path}></path>
          </svg>
        </m-grid-item>
      ))}
    </m-grid>
    <p className="demo-note" style={{ marginTop: 12 }}>{c(locale, '角标与禁用态同时可用；窄屏会自动降列。', 'Badges and disabled cells work together; columns drop on narrow screens.')}</p>
  </MobilePage>
);

const advancedColumnsFor = (locale: string) => [
  { key: 'name', label: c(locale, '项目', 'Project'), width: 200, sortable: true },
  { key: 'owner', label: c(locale, '负责人', 'Owner'), width: 130 },
  {
    key: 'status',
    label: c(locale, '状态', 'Status'),
    width: 120,
    filter: [
      { label: c(locale, '运行中', 'Live'), value: c(locale, '运行中', 'Live') },
      { label: c(locale, '草稿', 'Draft'), value: c(locale, '草稿', 'Draft') },
      { label: c(locale, '审核中', 'Review'), value: c(locale, '审核中', 'Review') },
    ],
  },
  { key: 'updated', label: c(locale, '更新时间', 'Updated'), width: 100, align: 'right' as const, mono: true, sortable: true },
];

const advancedRowsFor = (locale: string) => [
  { id: 'p1', name: 'Acme Storefront', owner: 'Lin Chen', status: c(locale, '运行中', 'Live'), updated: 2 },
  { id: 'p2', name: c(locale, '设计令牌', 'Design tokens'), owner: 'Maya Ortiz', status: c(locale, '草稿', 'Draft'), updated: 14 },
  { id: 'p3', name: c(locale, '分析边缘', 'Analytics edge'), owner: 'Kenji Sato', status: c(locale, '运行中', 'Live'), updated: 60 },
  { id: 'p4', name: c(locale, '文档迁移', 'Docs migration'), owner: 'Ana Silva', status: c(locale, '审核中', 'Review'), updated: 180 },
  { id: 'p5', name: c(locale, '账单门户', 'Billing portal'), owner: 'Lin Chen', status: c(locale, '运行中', 'Live'), updated: 1440 },
  { id: 'p6', name: c(locale, '移动端外壳', 'Mobile shell'), owner: 'Ben Park', status: c(locale, '草稿', 'Draft'), updated: 2880 },
  { id: 'p7', name: c(locale, '搜索索引', 'Search index'), owner: 'Maya Ortiz', status: c(locale, '运行中', 'Live'), updated: 4320 },
  { id: 'p8', name: c(locale, '审计日志', 'Audit trail'), owner: 'Sofia Alvarez', status: c(locale, '审核中', 'Review'), updated: 5760 },
];

const DesktopTableAdvancedDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <d-table
      columns={advancedColumnsFor(locale)}
      rows={advancedRowsFor(locale)}
      selectable
      paginated
      page-size={5}
      clear-label={c(locale, '清除', 'Clear')}
      count-suffix={c(locale, '项已选', 'selected')}
      empty-title={c(locale, '没有匹配的项目', 'No results')}
      empty-hint={c(locale, '试试调整搜索或筛选条件。', 'Try adjusting your search or filters.')}
    ></d-table>
    <p className="demo-note" style={{ marginTop: 10 }}>
      {c(locale, '点击列头排序，漏斗筛选状态，底部分页与每页条数。', 'Click headers to sort, funnel icons to filter, and the footer to page.')}
    </p>
  </Wide>
);

const tabItems = [
  { id: 'overview', label: 'Overview', count: 24 },
  { id: 'activity', label: 'Activity', count: 8 },
  { id: 'settings', label: 'Settings' },
];

const DesktopTabsCardDemo: ComponentType<DemoProps> = () => {
  const [value, setValue] = useState('overview');
  const ref = useDetails<HTMLElement>({ 'd-change': (detail) => setValue(String(detail.value ?? '')) });
  return (
    <Stack>
      <d-tabs ref={ref} variant="card" items={tabItems} value={value}></d-tabs>
      <p className="demo-note">Active tab: {value}</p>
    </Stack>
  );
};

const DesktopTabsEditableDemo: ComponentType<DemoProps> = () => {
  const [items, setItems] = useState(tabItems);
  const [value, setValue] = useState('overview');
  const ref = useDetails<HTMLElement>({
    'd-change': (detail) => setValue(String(detail.value ?? '')),
    'd-add': (detail) => {
      const next = { id: String(detail.id ?? Date.now()), label: 'New tab' };
      setItems((list) => [...list, next]);
      setValue(next.id);
    },
    'd-close': (detail) => {
      setItems((list) => list.filter((item) => item.id !== detail.value));
    },
  });
  return (
    <Stack>
      <d-tabs ref={ref} variant="editable" items={items} value={value}></d-tabs>
      <p className="demo-note">Active tab: {value}</p>
    </Stack>
  );
};

const uploadSeed = [
  { id: 'u1', name: 'cover.png', size: 284000, progress: 100, status: 'done' as const, preview: demoImage },
  { id: 'u2', name: 'tokens.json', size: 21400, progress: 100, status: 'done' as const },
  { id: 'u3', name: 'diagram.png', size: 682000, progress: 64, status: 'uploading' as const, preview: demoImage },
];

const DesktopUploadPictureDemo: ComponentType<DemoProps> = ({ locale }) => (
  <Wide>
    <d-upload variant="picture" label={c(locale, '上传', 'Upload')} files={uploadSeed}></d-upload>
    <p className="demo-note" style={{ marginTop: 10 }}>{c(locale, '图片生成缩略图，悬停显示移除按钮。', 'Images render thumbnails and reveal a remove action on hover.')}</p>
  </Wide>
);

const DesktopTooltipPlacementsDemo: ComponentType<DemoProps> = () => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, padding: '30px 40px' }}>
    <d-tooltip content="Top placement" placement="top" arrow><d-button variant="secondary">Top</d-button></d-tooltip>
    <d-tooltip content="Bottom placement" placement="bottom" arrow><d-button variant="secondary">Bottom</d-button></d-tooltip>
    <d-tooltip content="Left placement" placement="left" arrow><d-button variant="secondary">Left</d-button></d-tooltip>
    <d-tooltip content="Right placement" placement="right" arrow><d-button variant="secondary">Right</d-button></d-tooltip>
  </div>
);

const DesktopBreadcrumbsCollapseDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [path, setPath] = useState('Components');
  const ref = useDetails<HTMLElement>({ 'd-navigate': (detail) => setPath(String(detail.label ?? '')) });
  return (
    <Stack>
      <d-breadcrumbs
        ref={ref}
        max-items={4}
        items={[
          { label: c(locale, '首页', 'Home') },
          { label: c(locale, '设计系统', 'Design system') },
          { label: c(locale, '基础', 'Foundations') },
          { label: c(locale, '颜色', 'Color') },
          { label: c(locale, '语义色', 'Semantic color') },
          { label: c(locale, '组件', 'Components') },
        ]}
      ></d-breadcrumbs>
      <p className="demo-note">{c(locale, `当前：${path}`, `Current: ${path}`)}</p>
    </Stack>
  );
};

const treeItems = [
  { id: 'src', label: 'src', children: [{ id: 'app', label: 'app.ts' }, { id: 'styles', label: 'styles.css' }] },
  { id: 'docs', label: 'docs', children: [{ id: 'guide', label: 'guide.md' }, { id: 'api', label: 'api.md' }] },
  { id: 'assets', label: 'assets', children: [{ id: 'logo', label: 'logo.svg' }] },
];

const DesktopTreeCheckableDemo: ComponentType<DemoProps> = () => {
  const [checked, setChecked] = useState(['app', 'styles']);
  const ref = useDetails<HTMLElement>({ 'd-check': (detail) => setChecked((detail.keys as string[]) ?? []) });
  return (
    <Wide>
      <d-tree ref={ref} items={treeItems} expanded-keys={['src', 'docs']} checkable draggable checked-keys={checked}></d-tree>
      <p className="demo-note" style={{ marginTop: 8 }}>Checked: {checked.join(', ') || 'none'} · drag rows to reorder</p>
    </Wide>
  );
};

const DesktopDialogComboDemo: ComponentType<DemoProps> = ({ locale }) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const dialogRef = useDetails<HTMLElement>({ 'd-close': () => setDialogOpen(false) });
  const sheetRef = useDetails<HTMLElement>({ 'd-close': () => setSheetOpen(false) });
  return (
    <>
      <Stack>
        <Row>
          <d-button variant="primary" onClick={() => setDialogOpen(true)}>{c(locale, '打开对话框', 'Open dialog')}</d-button>
          <d-button variant="secondary" onClick={() => setSheetOpen(true)}>{c(locale, '打开抽屉', 'Open drawer')}</d-button>
        </Row>
        <p className="demo-note">{c(locale, '对话框用于确认，抽屉用于持续编辑，可组合使用。', 'Dialogs confirm; drawers support ongoing edits. They can be combined.')}</p>
      </Stack>
      <d-dialog ref={dialogRef} open={dialogOpen} title={c(locale, '删除项目？', 'Delete project?')} description={c(locale, '该操作无法撤销。', 'This cannot be undone.')}>
        <p className="demo-note">{c(locale, '所有部署与分析数据都会被移除。', 'All deployments and analytics will be removed.')}</p>
        <d-button slot="footer" variant="danger" onClick={() => setDialogOpen(false)}>{c(locale, '删除', 'Delete')}</d-button>
        <d-button slot="footer" variant="secondary" onClick={() => setDialogOpen(false)}>{c(locale, '取消', 'Cancel')}</d-button>
      </d-dialog>
      <d-sheet ref={sheetRef} open={sheetOpen} title={c(locale, '筛选条件', 'Filters')}>
        <d-form>
          <d-form-item label={c(locale, '状态', 'Status')}><d-input value="Live"></d-input></d-form-item>
          <d-form-item label={c(locale, '负责人', 'Owner')}><d-input placeholder={c(locale, '全部', 'Anyone')}></d-input></d-form-item>
        </d-form>
        <d-button slot="footer" variant="primary" onClick={() => setSheetOpen(false)}>{c(locale, '应用', 'Apply')}</d-button>
      </d-sheet>
    </>
  );
};

const DesktopSkeletonFormDemo: ComponentType<DemoProps> = () => (
  <Stack>
    <d-skeleton variant="form" lines={3}></d-skeleton>
    <d-skeleton variant="card"></d-skeleton>
  </Stack>
);

export const desktopDemosPhase2: Record<string, ComponentType<DemoProps>> = {
  autocomplete: DesktopAutoCompleteDemo,
  'input-number': DesktopInputNumberDemo,
  cascader: DesktopCascaderDemo,
  'tree-select': DesktopTreeSelectDemo,
  'color-picker': DesktopColorPickerDemo,
  mentions: DesktopMentionsDemo,
  form: DesktopFormDemo,
  list: DesktopListDemo,
  collapse: DesktopCollapseDemo,
  carousel: DesktopCarouselDemo,
  image: DesktopImageDemo,
  qrcode: DesktopQrcodeDemo,
  watermark: DesktopWatermarkDemo,
  calendar: DesktopCalendarDemo,
  menu: DesktopMenuDemo,
  anchor: DesktopAnchorDemo,
  'back-top': DesktopBackTopDemo,
  'float-button': DesktopFloatButtonDemo,
  affix: DesktopAffixDemo,
  popconfirm: DesktopPopconfirmDemo,
  notification: DesktopNotificationDemo,
  result: DesktopResultDemo,
  spin: DesktopSpinDemo,
  tour: DesktopTourDemo,
  space: DesktopSpaceDemo,
  flex: DesktopFlexDemo,
  grid: DesktopGridDemo,
  divider: DesktopDividerDemo,
  transfer: DesktopTransferDemo,
  splitter: DesktopSplitterDemo,
  comment: DesktopCommentDemo,
  tag: DesktopTagDemo,
  'avatar-group': DesktopAvatarGroupDemo,
  'table:advanced': DesktopTableAdvancedDemo,
  'tabs:card': DesktopTabsCardDemo,
  'tabs:editable': DesktopTabsEditableDemo,
  'upload:picture': DesktopUploadPictureDemo,
  'tooltip:placements': DesktopTooltipPlacementsDemo,
  'breadcrumbs:collapse': DesktopBreadcrumbsCollapseDemo,
  'tree:checkable': DesktopTreeCheckableDemo,
  'dialog:combo': DesktopDialogComboDemo,
  'skeleton:form': DesktopSkeletonFormDemo,
};

export const mobileDemosPhase2: Record<string, ComponentType<DemoProps>> = {
  picker: MobilePickerDemo,
  'pull-refresh': MobilePullRefreshDemo,
  'notice-bar': MobileNoticeBarDemo,
  'index-bar': MobileIndexBarDemo,
  stepper: MobileStepperDemo,
  grid: MobileGridDemo,
  'mobile-grid': MobileGridDemo,
};
