import { DocsShell, type TocItem } from '../components/DocsShell';
import { componentNamesZh } from '../data/labels';
import { categoryMeta, categoryOrder, entriesForCategory } from '../data/navigation';
import type { RegistryEntry } from '../data/registry';
import { useApp } from '../lib/app-context';
import { hrefFor } from '../lib/router';

const categories = [...categoryOrder];
const toc: TocItem[] = categories.map((id) => ({ id: `category-${id}`, zh: categoryMeta[id].zh, en: categoryMeta[id].en }));

const platformLabel = (platform: RegistryEntry['platform'], locale: 'zh' | 'en'): string => {
  if (platform === 'both') return locale === 'zh' ? '桌面 + 移动' : 'Desktop + Mobile';
  if (platform === 'desktop') return locale === 'zh' ? '桌面' : 'Desktop';
  return locale === 'zh' ? '移动' : 'Mobile';
};

const miniImage = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a5cff"/><stop offset="1" stop-color="#22c3a6"/></linearGradient></defs><rect width="480" height="220" fill="url(#g)"/><circle cx="110" cy="70" r="64" fill="#ffffff" opacity=".16"/><path d="M0 180 120 130 240 158 360 100 480 132V220H0Z" fill="#ffffff" opacity=".18"/></svg>',
)}`;

function MiniPreview({ id, locale }: { id: string; locale: 'zh' | 'en' }) {
  const c = (zh: string, en: string) => (locale === 'zh' ? zh : en);
  switch (id) {
    case 'button':
      return (
        <div className="mini-row">
          <d-button size="sm" variant="primary">{c('继续', 'Continue')}</d-button>
          <d-button size="sm" variant="secondary">{c('取消', 'Cancel')}</d-button>
        </div>
      );
    case 'input':
      return <d-input placeholder="you@example.com"></d-input>;
    case 'select':
      return (
        <d-select
          options={[
            { value: 'production', label: c('生产', 'Production') },
            { value: 'staging', label: c('预发', 'Staging') },
          ]}
          value="production"
        ></d-select>
      );
    case 'switch':
      return (
        <div className="mini-col">
          <d-switch checked label={c('通知', 'Alerts')}></d-switch>
          <d-switch label={c('每周摘要', 'Weekly digest')}></d-switch>
        </div>
      );
    case 'checkbox':
      return (
        <div className="mini-col">
          <d-checkbox checked label={c('包含归档', 'Include archived')}></d-checkbox>
          <d-checkbox label={c('通知关注者', 'Notify followers')}></d-checkbox>
        </div>
      );
    case 'radio':
      return (
        <div className="mini-col">
          <d-radio checked label={c('专业版', 'Pro')} name="mini-plan" value="pro"></d-radio>
          <d-radio label={c('团队版', 'Team')} name="mini-plan" value="team"></d-radio>
        </div>
      );
    case 'segmented':
      return (
        <d-segmented
          value="week"
          options={[
            { value: 'day', label: c('日', 'Day') },
            { value: 'week', label: c('周', 'Week') },
            { value: 'month', label: c('月', 'Month') },
          ]}
        ></d-segmented>
      );
    case 'table':
      return (
        <d-table
          columns={[
            { key: 'name', label: c('项目', 'Project'), width: 130 },
            { key: 'status', label: c('状态', 'Status'), width: 74 },
          ]}
          rows={[
            { id: '1', name: c('商店', 'Storefront'), status: c('运行中', 'Live') },
            { id: '2', name: c('设计令牌', 'Tokens'), status: c('草稿', 'Draft') },
          ]}
        ></d-table>
      );
    case 'tabs':
      return (
        <d-tabs
          value="all"
          items={[
            { id: 'all', label: c('全部', 'All'), count: 24 },
            { id: 'open', label: c('进行中', 'Open'), count: 3 },
          ]}
        ></d-tabs>
      );
    case 'pagination':
      return <d-pagination total={9} value={4}></d-pagination>;
    case 'badge':
      return (
        <div className="mini-row">
          <d-badge tone="success" dot>{c('运行中', 'Live')}</d-badge>
          <d-badge tone="info">{c('审核中', 'Review')}</d-badge>
          <d-badge tone="violet">{c('设计', 'Design')}</d-badge>
          <d-badge tone="lemon">{c('置顶', 'Pinned')}</d-badge>
        </div>
      );
    case 'avatar':
      return (
        <div className="mini-row">
          <d-avatar name="Lin Chen" size={44} status="online"></d-avatar>
          <d-avatar name="Maya Ortiz" size={36}></d-avatar>
          <d-avatar name="Kenji Sato" size={28}></d-avatar>
        </div>
      );
    case 'search-field':
      return <d-search-field placeholder={c('搜索项目', 'Search projects')} shortcut="⌘K"></d-search-field>;
    case 'toolbar':
      return (
        <d-toolbar title={c('项目', 'Projects')} subtitle={c('24 个活跃项目', '24 active')}>
          <d-button slot="actions" size="sm" variant="primary">{c('新建', 'New')}</d-button>
        </d-toolbar>
      );
    case 'nav-bar':
      return (
        <div className="mini-phone">
          <m-nav-bar title={c('资料库', 'Library')}></m-nav-bar>
          <m-list-cell title={c('界面动效', 'Interface Motion')} subtitle="Sofia Alvarez" chevron></m-list-cell>
        </div>
      );
    case 'tab-bar':
      return (
        <m-tab-bar
          value="library"
          items={[
            { id: 'home', label: c('首页', 'Home'), icon: 'home' },
            { id: 'search', label: c('搜索', 'Search'), icon: 'search' },
            { id: 'library', label: c('资料库', 'Library'), icon: 'library' },
            { id: 'profile', label: c('我的', 'Profile'), icon: 'user' },
          ]}
        ></m-tab-bar>
      );
    case 'list-cell':
      return (
        <div className="mini-group">
          <m-list-cell title={c('无线局域网', 'Wi-Fi')} value={c('办公网络', 'Acme Office')} chevron></m-list-cell>
          <m-list-cell title={c('蓝牙', 'Bluetooth')} value={c('开启', 'On')} chevron></m-list-cell>
        </div>
      );
    case 'dialog':
      return (
        <div className="mini-dialog">
          <strong>{c('删除项目？', 'Delete project?')}</strong>
          <span>{c('此操作无法撤销。', 'This cannot be undone.')}</span>
          <div className="mini-dialog-actions">
            <i>{c('取消', 'Cancel')}</i>
            <i className="danger">{c('删除', 'Delete')}</i>
          </div>
        </div>
      );
    case 'sheet':
      return (
        <div className="mini-sheet">
          <span className="mini-handle"></span>
          <strong>{c('筛选器', 'Filters')}</strong>
          <span className="mini-line"></span>
          <span className="mini-line short"></span>
        </div>
      );
    case 'toast':
      return (
        <div className="mini-toast">
          <span className="mini-toast-dot"></span>
          {c('更改已保存', 'Changes saved')}
        </div>
      );
    case 'tooltip':
      return (
        <div className="mini-tooltip">
          <span className="mini-tip">{c('复制链接', 'Copy link')}</span>
          <span className="mini-tip-target">{c('复制', 'Copy')}</span>
        </div>
      );
    case 'action-sheet':
      return (
        <div className="mini-action-sheet">
          <div className="mini-action-card">
            <span>{c('复制', 'Duplicate')}</span>
            <span className="danger">{c('删除', 'Delete')}</span>
          </div>
          <div className="mini-action-cancel">{c('取消', 'Cancel')}</div>
        </div>
      );
    case 'alert':
      return (
        <div className="mini-alert">
          <strong>{c('删除项目？', 'Delete project?')}</strong>
          <span>{c('此操作无法撤销。', 'This cannot be undone.')}</span>
          <div className="mini-dialog-actions">
            <i>{c('取消', 'Cancel')}</i>
            <i className="danger">{c('删除', 'Delete')}</i>
          </div>
        </div>
      );
    case 'context-menu':
      return (
        <div className="mini-menu">
          <span>{c('打开项目', 'Open project')} <em>↵</em></span>
          <span>{c('复制', 'Duplicate')} <em>⌘D</em></span>
          <span className="sep"></span>
          <span className="danger">{c('删除', 'Delete')} <em>⌫</em></span>
        </div>
      );
    case 'command-palette':
      return (
        <div className="mini-palette">
          <div className="mini-palette-search">{c('搜索命令…', 'Search commands…')} <kbd>esc</kbd></div>
          <div className="mini-palette-row active"><span>{c('前往项目', 'Go to Projects')}</span><em>G P</em></div>
          <div className="mini-palette-row"><span>{c('新建项目', 'New project')}</span><em>⌘N</em></div>
        </div>
      );
    case 'sidebar':
      return (
        <div className="mini-rail">
          <span className="mini-rail-brand"></span>
          <span className="active"></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      );
    case 'swipe-action':
      return (
        <div className="mini-swipe">
          <div className="mini-swipe-cell">{c('设计评审', 'Design review')}</div>
          <div className="mini-swipe-actions"><span>{c('更多', 'More')}</span><span className="danger">{c('删除', 'Delete')}</span></div>
        </div>
      );
    case 'steps':
      return (
        <div className="mini-wide">
          <d-steps
            items={[
              { id: 'cart', label: c('购物车', 'Cart') },
              { id: 'address', label: c('地址', 'Address') },
              { id: 'pay', label: c('支付', 'Payment') },
            ]}
            current={1}
          ></d-steps>
        </div>
      );
    case 'breadcrumbs':
      return (
        <div className="mini-wide">
          <d-breadcrumbs
            items={[
              { label: c('项目', 'Projects'), href: '#/components' },
              { label: c('商店', 'Storefront') },
              { label: c('设置', 'Settings') },
            ]}
          ></d-breadcrumbs>
        </div>
      );
    case 'slider':
      return (
        <div className="mini-wide mini-compact">
          <d-slider label={c('音量', 'Volume')} value={64} unit="%" show-value></d-slider>
        </div>
      );
    case 'date-picker':
      return (
        <div className="mini-wide mini-compact">
          <d-date-picker label={c('开始日期', 'Start date')} value="2026-03-14"></d-date-picker>
        </div>
      );
    case 'upload':
      return (
        <div className="mini-wide mini-compact">
          <d-upload label={c('拖入文件', 'Drop files here')} hint={c('PNG、PDF · 10 MB', 'PNG, PDF · 10 MB')}></d-upload>
        </div>
      );
    case 'rating':
      return (
        <div className="mini-col mini-center">
          <d-rating value={4} show-value></d-rating>
          <d-rating value={3} readonly></d-rating>
        </div>
      );
    case 'progress':
      return (
        <div className="mini-wide mini-compact">
          <d-progress value={64} label={c('正在导入记录', 'Importing records')} show-value></d-progress>
          <d-progress value={38} tone="warning" show-value></d-progress>
        </div>
      );
    case 'skeleton':
      return (
        <div className="mini-wide mini-compact">
          <d-skeleton lines={2} width="86%"></d-skeleton>
          <d-skeleton variant="rect" height="42px"></d-skeleton>
        </div>
      );
    case 'empty':
      return (
        <div className="mini-wide mini-center">
          <d-empty title={c('暂无结果', 'No results')} description={c('试试更宽泛的搜索。', 'Try a broader search.')} icon="search"></d-empty>
        </div>
      );
    case 'statistic':
      return (
        <div className="mini-stat">
          <d-statistic label={c('收入', 'Revenue')} value="$24,580" trend="up" trend-value="+12.4%"></d-statistic>
        </div>
      );    case 'description-list':
      return (
        <div className="mini-wide mini-compact">
          <d-description-list
            items={[
              { label: c('负责人', 'Owner'), value: 'Lin Chen' },
              { label: c('区域', 'Region'), value: 'eu-west-1' },
              { label: c('运行时', 'Runtime'), value: 'Node 22' },
              { label: c('状态', 'Status'), value: c('运行中', 'Live') },
            ]}
          ></d-description-list>
        </div>
      );
    case 'timeline':
      return (
        <div className="mini-wide mini-compact">
          <d-timeline
            items={[
              { id: '1', title: c('已部署', 'Deployed'), time: '09:42', tone: 'success' },
              { id: '2', title: c('请求审核', 'Review requested'), time: '09:18' },
              { id: '3', title: c('构建失败', 'Build failed'), time: '08:51', tone: 'danger' },
            ]}
          ></d-timeline>
        </div>
      );
    case 'popover':
      return (
        <div className="mini-popover">
          <span className="mini-tip mini-popover-tip">{c('每次推送都会触发部署。', 'Deploys run on every push.')}</span>
          <span className="mini-tip-target">{c('详情', 'Details')}</span>
        </div>
      );
    case 'dropdown':
      return (
        <div className="mini-menu">
          <span>{c('编辑项目', 'Edit project')} <em>⌘E</em></span>
          <span>{c('复制', 'Duplicate')} <em>⌘D</em></span>
          <span className="sep"></span>
          <span className="danger">{c('删除', 'Delete')} <em>⌫</em></span>
        </div>
      );
    case 'tree':
      return (
        <div className="mini-tree">
          <span><i>▾</i> src</span>
          <span className="depth"><i>·</i> app.ts</span>
          <span className="depth"><i>▾</i> components</span>
          <span className="depth-2 active"><i>·</i> chart.ts</span>
          <span><i>▸</i> docs</span>
        </div>
      );
    case 'chart':
      return (
        <div className="mini-chart">
          <svg viewBox="0 0 220 90" fill="none" aria-hidden="true">
            <path d="M4 78h212" stroke="currentColor" strokeOpacity=".12"></path>
            <path d="M4 44h212M4 12h212" stroke="currentColor" strokeOpacity=".07"></path>
            <path d="M6 70 38 56 70 62 102 38 134 30 166 40 198 16V82H6Z" fill="var(--ui-color-chart-1)" fillOpacity=".10"></path>
            <path d="M6 70 38 56 70 62 102 38 134 30 166 40 198 16" stroke="var(--ui-color-chart-1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M6 76 38 68 70 70 102 58 134 54 166 58 198 44" stroke="var(--ui-color-chart-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M6 80 38 74 70 76 102 68 134 64 166 66 198 58" stroke="var(--ui-color-chart-3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </div>
      );
    case 'autocomplete':
      return (
        <d-autocomplete
          value="Ber"
          placeholder={c('输入城市名称…', 'Start typing a city…')}
          options={[
            { value: 'berlin', label: c('柏林', 'Berlin'), description: c('德国', 'Germany') },
            { value: 'bergen', label: c('卑尔根', 'Bergen'), description: c('挪威', 'Norway') },
            { value: 'boston', label: c('波士顿', 'Boston'), description: c('美国', 'United States') },
          ]}
        ></d-autocomplete>
      );
    case 'input-number':
      return <d-input-number value={3} min={1} max={20} unit={c('个座位', 'seats')} label={c('座位数', 'Seats')}></d-input-number>;
    case 'cascader':
      return (
        <d-cascader
          label={c('办公区域', 'Office region')}
          value={['eu', 'de', 'ber']}
          options={[
            {
              value: 'eu',
              label: c('欧洲', 'Europe'),
              children: [
                { value: 'de', label: c('德国', 'Germany'), children: [{ value: 'ber', label: c('柏林', 'Berlin') }] },
                { value: 'no', label: c('挪威', 'Norway'), children: [{ value: 'bgo', label: c('卑尔根', 'Bergen') }] },
              ],
            },
            { value: 'us', label: c('北美', 'North America'), children: [{ value: 'nyc', label: c('纽约', 'New York') }] },
          ]}
        ></d-cascader>
      );
    case 'tree-select':
      return (
        <d-tree-select
          label={c('工作区', 'Workspace')}
          value="design"
          options={[
            {
              id: 'acme',
              label: c('Acme 公司', 'Acme Inc.'),
              children: [
                { id: 'design', label: c('设计', 'Design') },
                { id: 'engineering', label: c('工程', 'Engineering'), children: [{ id: 'platform', label: c('平台', 'Platform') }] },
              ],
            },
            { id: 'personal', label: c('个人', 'Personal') },
          ]}
        ></d-tree-select>
      );
    case 'color-picker':
      return <d-color-picker label={c('强调色', 'Accent color')} value="#5b4bdc"></d-color-picker>;
    case 'mentions':
      return <d-mentions placeholder={c('输入 @ 提及成员…', 'Type @ to mention…')} rows={2}></d-mentions>;
    case 'form':
      return (
        <d-form layout="horizontal" label-width={78}>
          <d-form-item label={c('名称', 'Name')} required>
            <d-input value="acme-design" placeholder={c('工作区', 'Workspace')}></d-input>
          </d-form-item>
          <d-form-item label={c('座位数', 'Seats')}>
            <d-input-number value={6} min={1} max={50}></d-input-number>
          </d-form-item>
        </d-form>
      );
    case 'list':
      return (
        <d-list
          items={[
            { id: '1', title: c('设计令牌 v5.1', 'Design tokens v5.1'), description: c('Maya 更新了 42 个令牌', 'Maya updated 42 tokens'), meta: '2h' },
            { id: '2', title: c('分析边缘', 'Analytics edge'), description: c('Kenji 已发布到 3 个区域', 'Kenji shipped to 3 regions'), meta: '4h' },
          ]}
        ></d-list>
      );
    case 'collapse':
      return (
        <d-collapse
          active-keys={['billing']}
          items={[
            { id: 'billing', title: c('账单与发票', 'Billing & invoices'), content: c('发票按月开具。', 'Invoices are issued monthly.') },
            { id: 'security', title: c('安全与登录', 'Security & sign-in'), content: c('支持通行密钥与 SSO。', 'Passkeys and SSO are supported.') },
          ]}
        ></d-collapse>
      );
    case 'carousel':
      return (
        <div style={{ width: 258, height: 118, overflow: 'hidden', borderRadius: 'var(--ui-radius-lg)' }}>
          <d-carousel
            index={0}
            items={[
              { id: '1', eyebrow: c('新功能', 'New'), title: c('设计令牌 5.1', 'Design tokens 5.1'), description: c('一套变量覆盖所有主题。', 'One variable set for every theme.') },
              { id: '2', eyebrow: c('团队', 'Teams'), title: c('评论与提及', 'Comments & mentions'), description: c('就地讨论细节。', 'Discuss details in place.') },
            ]}
          ></d-carousel>
        </div>
      );
    case 'image':
      return <d-image src={miniImage} alt={c('工作区分析封面', 'Workspace analytics cover')} width="240px" height="110px" preview></d-image>;
    case 'qrcode':
      return <d-qrcode value="https://acme.design/invite/8f3k" size={96} label={c('扫码加入', 'Scan to join')}></d-qrcode>;
    case 'watermark':
      return (
        <d-watermark text={c('Acme · 机密', 'Acme · Confidential')} gap={26} rotate={-18} opacity={0.1}>
          <div style={{ width: 226, height: 104, display: 'grid', placeItems: 'center', border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-md)', background: 'var(--ui-color-surface)', fontSize: 12, fontWeight: 600 }}>
            {c('季度收入', 'Quarterly revenue')}
          </div>
        </d-watermark>
      );
    case 'calendar':
      return (
        <div style={{ width: 210, height: 130, overflow: 'hidden' }}>
          <div style={{ width: 380, transform: 'scale(0.6)', transformOrigin: 'top left' }}>
            <d-calendar value="2026-03-14" show-view-switch={false}></d-calendar>
          </div>
        </div>
      );
    case 'menu':
      return (
        <div style={{ width: 178 }}>
          <d-menu
            selected-key="overview"
            items={[
              { id: 'overview', label: c('概览', 'Overview'), icon: 'home' },
              { id: 'projects', label: c('项目', 'Projects'), icon: 'folder', badge: '12' },
              { id: 'team', label: c('团队', 'Team'), icon: 'users', children: [{ id: 'members', label: c('成员', 'Members') }] },
              { id: 'settings', label: c('设置', 'Settings'), icon: 'settings' },
            ]}
          ></d-menu>
        </div>
      );
    case 'anchor':
      return (
        <div style={{ width: 170, paddingLeft: 8 }}>
          <d-anchor
            items={[
              { id: 'intro', label: c('介绍', 'Introduction') },
              { id: 'api', label: 'API' },
              { id: 'a11y', label: c('可访问性', 'Accessibility') },
            ]}
          ></d-anchor>
        </div>
      );
    case 'back-top':
      return (
        <div style={{ width: 226, height: 110, position: 'relative', border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-md)', background: 'var(--ui-color-surface)' }}>
          {[0, 1, 2, 3].map((line) => (
            <span key={line} className="mini-line" style={{ width: `${92 - line * 12}%`, margin: '9px 10px' }}></span>
          ))}
          <span style={{ position: 'absolute', right: 10, bottom: 10, width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--ui-color-primary)', color: 'var(--ui-color-primary-contrast)', boxShadow: 'var(--ui-shadow-2)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7"></path>
            </svg>
          </span>
        </div>
      );
    case 'float-button':
      return (
        <d-space size="md">
          <d-float-button icon="plus" tone="primary" badge={2}></d-float-button>
          <d-float-button icon="message" shape="square"></d-float-button>
          <d-float-button icon="help"></d-float-button>
        </d-space>
      );
    case 'affix':
      return (
        <div style={{ width: 226, border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-md)', overflow: 'hidden', background: 'var(--ui-color-surface)' }}>
          <d-affix offset-top={0}>
            <div style={{ padding: '9px 12px', background: 'var(--ui-color-surface-raised)', borderBottom: '1px solid var(--ui-color-border-subtle)', fontWeight: 600, fontSize: 12 }}>
              {c('筛选与排序', 'Filters & sorting')}
            </div>
          </d-affix>
          {[0, 1, 2].map((line) => (
            <span key={line} className="mini-line" style={{ width: `${86 - line * 14}%`, margin: '9px 12px' }}></span>
          ))}
        </div>
      );
    case 'popconfirm':
      return (
        <d-popconfirm open title={c('归档项目？', 'Archive project?')} description={c('随时可以恢复。', 'You can restore it anytime.')} confirm-text={c('归档', 'Archive')} cancel-text={c('取消', 'Cancel')}>
          <d-button variant="secondary" size="sm">{c('归档项目', 'Archive project')}</d-button>
        </d-popconfirm>
      );
    case 'notification':
      return (
        <div className="mini-dialog" style={{ width: 206 }}>
          <strong>{c('部署完成', 'Deploy finished')}</strong>
          <span>{c('生产环境已更新到构建 128。', 'Production is on build 128.')}</span>
          <div className="mini-dialog-actions">
            <i>{c('查看', 'View')}</i>
            <i>{c('忽略', 'Dismiss')}</i>
          </div>
        </div>
      );
    case 'result':
      return (
        <div style={{ width: 220, height: 128, overflow: 'hidden' }}>
          <div style={{ width: 360, transform: 'scale(0.58)', transformOrigin: 'top left' }}>
            <d-result status="success" title={c('支付完成', 'Payment complete')} description={c('收据已发送至 lin@acme.com。', 'A receipt was sent to lin@acme.com.')}></d-result>
          </div>
        </div>
      );
    case 'spin':
      return (
        <div style={{ width: '100%', maxWidth: 220, height: 96, position: 'relative', border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-md)', background: 'var(--ui-color-surface)' }}>
          <span className="mini-line" style={{ width: '70%', margin: '16px 14px' }}></span>
          <span className="mini-line" style={{ width: '48%', margin: '0 14px' }}></span>
          <d-spin spinning tip={c('正在刷新…', 'Refreshing…')}></d-spin>
        </div>
      );
    case 'tour':
      return (
        <div style={{ width: 210, position: 'relative' }}>
          <div style={{ height: 58, borderRadius: 'var(--ui-radius-md)', border: '1px solid var(--ui-color-primary)', background: 'var(--ui-color-primary-soft)' }}></div>
          <div className="mini-dialog" style={{ width: 'auto', marginTop: 8, padding: 10, alignItems: 'flex-start' }}>
            <strong>{c('从这里开始', 'Start here')}</strong>
            <span>{c('创建你的第一个项目。', 'Create your first project.')}</span>
            <div className="mini-dialog-actions" style={{ width: '100%' }}>
              <i>{c('跳过', 'Skip')}</i>
              <i className="danger">{c('下一步', 'Next')}</i>
            </div>
          </div>
        </div>
      );
    case 'space':
      return (
        <d-space size="sm" direction="vertical">
          <d-space size="sm">
            <d-button size="sm" variant="primary">{c('保存', 'Save')}</d-button>
            <d-button size="sm" variant="secondary">{c('取消', 'Cancel')}</d-button>
          </d-space>
          <span className="demo-note">{c('垂直间距：8px', 'Vertical rhythm: 8px')}</span>
        </d-space>
      );
    case 'flex':
      return (
        <div style={{ width: 240 }}>
          <d-flex justify="between" align="center">
            <strong style={{ fontSize: 12 }}>{c('团队成员', 'Team members')}</strong>
            <d-button size="sm" variant="primary">{c('邀请', 'Invite')}</d-button>
          </d-flex>
          <d-divider dashed></d-divider>
          <d-flex gap="sm" wrap>
            <d-avatar name="Lin Chen" size={28}></d-avatar>
            <d-avatar name="Maya Ortiz" size={28}></d-avatar>
            <d-avatar name="Kenji Sato" size={28}></d-avatar>
            <d-avatar name="Ana Silva" size={28}></d-avatar>
          </d-flex>
        </div>
      );
    case 'grid':
      return (
        <div style={{ width: '100%', maxWidth: 240 }}>
          <d-grid min-column="78px" gap={6}>
            {[
              [c('项目', 'Projects'), '24'],
              [c('构建', 'Builds'), '128'],
              [c('成员', 'Members'), '38'],
              [c('存储', 'Storage'), '68%'],
            ].map(([label, value]) => (
              <div key={label} style={{ padding: 8, border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-sm)', background: 'var(--ui-color-surface)' }}>
                <span style={{ fontSize: 10, color: 'var(--ui-color-label-2)' }}>{label}</span>
                <div style={{ fontSize: 16, fontWeight: 600 }}>{value}</div>
              </div>
            ))}
          </d-grid>
        </div>
      );
    case 'divider':
      return (
        <div style={{ width: 230 }}>
          <d-divider>{c('高级设置', 'Advanced settings')}</d-divider>
          <d-divider dashed align="start">{c('仅管理员', 'Admins only')}</d-divider>
          <d-divider></d-divider>
        </div>
      );
    case 'transfer':
      return (
        <div style={{ width: 236, height: 118, overflow: 'hidden' }}>
          <div style={{ width: 360, transform: 'scale(0.64)', transformOrigin: 'top left' }}>
            <d-transfer
              items={[
                { key: 'read', label: c('读取项目', 'Read projects'), description: c('查看数据', 'View data') },
                { key: 'write', label: c('写入项目', 'Write projects'), description: c('创建和编辑', 'Create and edit') },
                { key: 'deploy', label: c('部署', 'Deploy'), description: c('发布到生产环境', 'Publish to production') },
              ]}
              value={['read']}
            ></d-transfer>
          </div>
        </div>
      );
    case 'splitter':
      return (
        <div style={{ width: 240, height: 112, border: '1px solid var(--ui-color-border-subtle)', borderRadius: 'var(--ui-radius-md)', overflow: 'hidden', background: 'var(--ui-color-surface)' }}>
          <d-splitter value={38} min={20} max={72}>
            <div slot="start" style={{ padding: 8, height: '100%', borderRight: '1px solid var(--ui-color-separator)' }}>
              <span className="demo-note">{c('文件', 'Files')}</span>
              {['tokens.json', 'theme.css', 'index.ts'].map((name) => (
                <p key={name} className="demo-note" style={{ padding: '3px 0', fontSize: 10 }}>{name}</p>
              ))}
            </div>
            <div slot="end" style={{ padding: 8, height: '100%' }}>
              <span className="demo-note">tokens.json</span>
            </div>
          </d-splitter>
        </div>
      );
    case 'comment':
      return (
        <div style={{ width: 244, height: 128, overflow: 'hidden' }}>
          <div style={{ width: 330, transform: 'scale(0.72)', transformOrigin: 'top left' }}>
            <d-comment
              comments={[
                {
                  id: 'c1',
                  author: 'Maya Ortiz',
                  time: c('2 小时前', '2h ago'),
                  content: c('新的焦点环在两种主题下都清晰可读。', 'The new focus ring reads clearly on both themes.'),
                  likes: 4,
                  replies: [{ id: 'c2', author: 'Lin Chen', time: c('1 小时前', '1h ago'), content: c('同意，发布吧。', 'Agreed — ship it.'), likes: 2 }],
                },
              ]}
            ></d-comment>
          </div>
        </div>
      );
    case 'tag':
      return (
        <div className="mini-row">
          <d-tag tone="primary">{c('设计', 'Design')}</d-tag>
          <d-tag tone="success" dot>{c('运行中', 'Live')}</d-tag>
          <d-tag tone="warning">{c('审核中', 'In review')}</d-tag>
          <d-tag tone="danger">{c('已阻止', 'Blocked')}</d-tag>
          <d-tag closable round>{c('测试版', 'Beta')}</d-tag>
        </div>
      );
    case 'avatar-group':
      return (
        <d-avatar-group
          items={[{ name: 'Lin Chen' }, { name: 'Maya Ortiz' }, { name: 'Kenji Sato' }, { name: 'Ana Silva' }, { name: 'Ben Park' }]}
          max={4}
          total={12}
          size={32}
        ></d-avatar-group>
      );
    case 'picker':
      return (
        <div className="mini-sheet" style={{ left: 14, right: 14, bottom: 10 }}>
          <span className="mini-handle"></span>
          <strong>{c('选择城市', 'Choose a city')}</strong>
          <span style={{ textAlign: 'center', fontSize: 12, color: 'var(--ui-color-label-2)' }}>{c('柏林 · 卑尔根 · 波士顿', 'Berlin · Bergen · Boston')}</span>
          <div className="mini-dialog-actions">
            <i>{c('取消', 'Cancel')}</i>
            <i className="danger">{c('完成', 'Done')}</i>
          </div>
        </div>
      );
    case 'pull-refresh':
      return (
        <div className="mini-phone" style={{ height: 128, overflow: 'hidden' }}>
          <div style={{ height: 22, display: 'grid', placeItems: 'center', fontSize: 10, color: 'var(--ui-color-label-2)' }}>↓ {c('下拉刷新', 'Pull to refresh')}</div>
          <m-list-cell title={c('消息 1', 'Message 1')} subtitle={c('下拉刷新', 'Pull down to refresh')} chevron></m-list-cell>
          <m-list-cell title={c('消息 2', 'Message 2')} subtitle={c('下拉刷新', 'Pull down to refresh')} chevron></m-list-cell>
        </div>
      );
    case 'notice-bar':
      return (
        <div style={{ width: '100%', maxWidth: 232 }}>
          <m-notice-bar text={c('今晚 23:00 计划维护。', 'Scheduled maintenance tonight at 23:00.')} tone="warning" action-text={c('详情', 'Details')} closable></m-notice-bar>
          <div style={{ height: 6 }}></div>
          <m-notice-bar text={c('同步完成，所有设备均为最新。', 'Sync complete. All devices are up to date.')} tone="success"></m-notice-bar>
        </div>
      );
    case 'index-bar':
      return (
        <div className="mini-phone" style={{ height: 132, overflow: 'hidden' }}>
          <m-index-bar
            groups={[
              { letter: 'A', items: [{ label: 'Ana Silva', description: c('产品设计师', 'Product designer') }, { label: 'Ava Chen', description: c('工程', 'Engineering') }] },
              { letter: 'L', items: [{ label: 'Lin Chen', description: c('设计负责人', 'Design lead') }] },
              { letter: 'M', items: [{ label: 'Maya Ortiz', description: c('产品', 'Product') }] },
            ]}
          ></m-index-bar>
        </div>
      );
    case 'stepper':
      return (
        <div className="mini-col">
          <span style={{ fontSize: 12, fontWeight: 500 }}>{c('票数', 'Tickets')}</span>
          <m-stepper value={2} min={1} max={9} label={c('票数', 'Ticket count')}></m-stepper>
        </div>
      );
    case 'mobile-grid':
      return (
        <div style={{ width: '100%', maxWidth: 220 }}>
          <m-grid columns={4} border>
            {[c('文件', 'Files'), c('照片', 'Photos'), c('音乐', 'Music'), c('钱包', 'Wallet')].map((label) => (
              <m-grid-item key={label} label={label} badge={label === 'Files' ? '3' : ''}>
                <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="3"></rect>
                </svg>
              </m-grid-item>
            ))}
          </m-grid>
        </div>
      );
    default:
      return null;
  }
}

export function ComponentsPage() {
  const { t, locale } = useApp();

  return (
    <DocsShell path="/components" toc={toc}>
      <article className="prose components-page">
        <header className="page-head components-head">
          <span className="eyebrow">{t('组件目录', 'Component index')}</span>
          <h1>{t('一套语言，两个平台', 'One language, two platforms')}</h1>
          <p className="lead">
            {t(
              '83 个组件按用途分为九类。每个缩略图都是真实渲染的组件，桌面专属组件不进入移动包，移动专属组件也不做桌面适配。',
              '83 components across nine categories. Every thumbnail is a real render; desktop-only components never enter the mobile package, and mobile-only components are not stretched to desktop.',
            )}
          </p>
          <div className="component-stats">
            <span><strong>83</strong> {t('个组件', 'components')}</span>
            <span><strong>9</strong> {t('个类别', 'categories')}</span>
            <span><strong>2</strong> {t('套平台语言', 'platform languages')}</span>
          </div>
          <nav className="category-jump" aria-label={t('类别跳转', 'Category jump')}>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => document.getElementById(`category-${category}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                data-jump={category}
              >
                {locale === 'zh' ? categoryMeta[category].zh : categoryMeta[category].en}
              </button>
            ))}
          </nav>
        </header>

        {categories.map((category) => {
          const entries = entriesForCategory(category);
          const meta = categoryMeta[category];
          return (
            <section id={`category-${category}`} className="doc-section category-section" key={category} data-category={category}>
              <div className="category-head">
                <div>
                  <h2>
                    <span>{locale === 'zh' ? meta.zh : meta.en}</span>
                    {locale === 'zh' ? <em className="category-en">{meta.en}</em> : null}
                  </h2>
                  <p>{locale === 'zh' ? meta.blurbZh : meta.blurbEn}</p>
                </div>
                <span>{entries.length}</span>
              </div>
              <div className="component-grid">
                {entries.map((entry) => (
                  <a
                    className="component-card"
                    key={entry.id}
                    href={hrefFor(`/components/${entry.id}`)}
                    data-component={entry.id}
                  >
                    <div className="mini-preview">
                      {entry.status ? (
                        <span className={`status-badge ${entry.status}`}>
                          {entry.status === 'new' ? t('新增', 'New') : t('测试版', 'Beta')}
                        </span>
                      ) : null}
                      <MiniPreview id={entry.id} locale={locale} />
                    </div>
                    <div className="component-card-body">
                      <div className="component-card-head">
                        <h3>
                          <span>{locale === 'zh' ? componentNamesZh[entry.id] ?? entry.name : entry.name}</span>
                          {locale === 'zh' ? <em className="card-title-en">{entry.name}</em> : null}
                        </h3>
                        <span className={`component-platform ${entry.platform}`}>{platformLabel(entry.platform, locale)}</span>
                      </div>
                      <p>{locale === 'zh' ? entry.zh : entry.en}</p>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </article>
    </DocsShell>
  );
}
