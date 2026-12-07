import { useApp } from '../lib/app-context';
import { hrefFor } from '../lib/router';
import { ArrowRightIcon } from '../components/icons';

const features = [
  {
    zh: '两套原生语言',
    en: 'Two native languages',
    zhBody: '桌面是信息密集的工具语言，移动端是单手可及的内容语言。独立包、独立 CSS、独立组件，而不是把同一套界面拉宽。',
    enBody: 'A dense tool language for desktop, a one-handed content language for mobile. Separate packages, CSS and components — not one layout stretched wider.',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="4" width="12" height="9" rx="2"></rect>
        <path d="M6 17h5"></path>
        <rect x="16.5" y="8" width="5" height="11" rx="1.8"></rect>
      </svg>
    ),
  },
  {
    zh: '真实可跑的组件',
    en: 'Real, runnable components',
    zhBody: '每个组件都是 Lit 3 + TypeScript 的 Web Component，带完整键盘路径、受控属性与自定义事件。文档里的预览就是发布包本身。',
    enBody: 'Every component is a Lit 3 + TypeScript Web Component with keyboard paths, controlled properties and custom events. The previews are the published package.',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"></path>
      </svg>
    ),
  },
  {
    zh: '克制的动效',
    en: 'Motion with restraint',
    zhBody: '状态变化 240–320ms，按压 100ms，统一 cubic-bezier(0.4, 0, 0.2, 1)。没有夸张回弹，并为减少动态偏好提供完整回退。',
    enBody: 'State changes run 240–320ms, presses 100ms, all on cubic-bezier(0.4, 0, 0.2, 1). No exaggerated bounce, with a complete reduced-motion fallback.',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12h4l2.5-6 4 12 2.5-6h5"></path>
      </svg>
    ),
  },
];

const wallRowsFor = (locale: string) => [
  { name: 'Acme Storefront', owner: 'Lin Chen', status: locale === 'zh' ? '运行中' : 'Live' },
  { name: locale === 'zh' ? '设计令牌' : 'Design tokens', owner: 'Maya Ortiz', status: locale === 'zh' ? '草稿' : 'Draft' },
  { name: locale === 'zh' ? '分析边缘' : 'Analytics edge', owner: 'Kenji Sato', status: locale === 'zh' ? '运行中' : 'Live' },
];

const wallColumns = [
  { key: 'name', label: '项目', width: 200 },
  { key: 'owner', label: '负责人', width: 130 },
  { key: 'status', label: '状态', width: 90 },
];

export function HomePage() {
  const { locale, t } = useApp();
  const c = (zh: string, en: string) => (locale === 'zh' ? zh : en);

  return (
    <div className="home">
      <section className="hero" data-testid="home-hero">
        <div className="hero-halo" aria-hidden="true"></div>
        <span className="hero-eyebrow">Acme UI · v5.2</span>
        <h1>{t('两套原生设计语言，一条质量底线。', 'Two native design languages. One quality bar.')}</h1>
        <p className="hero-lead">
          {t(
            '为桌面与移动端分别设计，共用同一组 token、同一套可访问性标准。没有“放大版手机”，也没有缩小的桌面端。',
            'Designed separately for desktop and mobile, sharing one token set and one accessibility bar. No scaled-up phone, no shrunken desktop.',
          )}
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={hrefFor('/components')} data-testid="hero-cta">
            {t('浏览组件', 'Explore components')}
            <ArrowRightIcon />
          </a>
          <a className="button button-secondary" href={hrefFor('/design')}>
            {t('设计原则', 'Design principles')}
          </a>
        </div>
        <p className="hero-meta">Web Components · Lit 3 · TypeScript · React 19 · Vite 6</p>
      </section>

      <section className="feature-strip" aria-label={t('特点', 'Highlights')}>
        {features.map((feature) => (
          <article className="feature-card" key={feature.en} data-testid="home-feature">
            <span className="feature-icon">{feature.icon}</span>
            <h2>{locale === 'zh' ? feature.zh : feature.en}</h2>
            <p>{locale === 'zh' ? feature.zhBody : feature.enBody}</p>
          </article>
        ))}
      </section>

      <section className="wall-section" data-testid="component-wall">
        <div className="section-heading">
          <span className="eyebrow">{t('组件墙', 'Component wall')}</span>
          <h2>{t('不是截图，是正在运行的组件。', 'Not screenshots — components that run.')}</h2>
          <p>
            {t(
              '下面每个界面都由 @ui-kit/desktop 与 @ui-kit/mobile 的真实元素组合而成。',
              'Every surface below is composed from real @ui-kit/desktop and @ui-kit/mobile elements.',
            )}
          </p>
        </div>

        <div className="wall-grid">
          <article className="wall-card wall-desktop">
            <div className="wall-preview">
              <div className="wall-app">
                <d-sidebar
                  collapsed
                  selected="projects"
                  sections={[
                    {
                      title: c('工作区', 'Workspace'),
                      items: [
                        { id: 'overview', label: c('概览', 'Overview'), icon: 'home' },
                        { id: 'projects', label: c('项目', 'Projects'), icon: 'grid' },
                        { id: 'datasets', label: c('数据集', 'Datasets'), icon: 'table' },
                        { id: 'pipelines', label: c('流水线', 'Pipelines'), icon: 'layers' },
                      ],
                    },
                    {
                      title: c('洞察', 'Insights'),
                      items: [
                        { id: 'activity', label: c('动态', 'Activity'), icon: 'chart' },
                        { id: 'team', label: c('团队', 'Team'), icon: 'users' },
                      ],
                    },
                  ]}
                >
                  <svg slot="brand" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 3 3.5 8v8L12 21l8.5-5V8z"></path>
                    <path d="M12 12v9M3.5 8 12 12l8.5-4"></path>
                  </svg>
                </d-sidebar>
                <div className="wall-app-main">
                  <d-toolbar title={c('项目', 'Projects')} subtitle={c('24 个活跃项目', '24 active projects')}>
                    <d-search-field slot="search" placeholder={c('搜索项目', 'Search projects')} shortcut="⌘K"></d-search-field>
                    <d-button slot="actions" variant="primary" size="sm">
                      {c('新建', 'New')}
                    </d-button>
                    <d-avatar slot="avatar" name="Lin Chen" size={28} status="online"></d-avatar>
                  </d-toolbar>
                  <div className="wall-app-body">
                    <d-table columns={wallColumns} rows={wallRowsFor(locale)}></d-table>
                  </div>
                </div>
              </div>
            </div>
            <div className="wall-meta">
              <h3>{t('桌面工作区', 'Desktop workspace')}</h3>
              <p>{t('248px 导航 · 52px 工具栏 · 44px 表格行', '248px rail · 52px toolbar · 44px rows')}</p>
            </div>
          </article>

          <article className="wall-card wall-mobile">
            <div className="wall-preview">
              <div className="wall-phone">
                <m-nav-bar title={c('资料库', 'Library')}></m-nav-bar>
                <div className="wall-phone-body">
                  <m-list-cell title={c('界面动效', 'Interface Motion')} subtitle="Sofia Alvarez" chevron interactive></m-list-cell>
                  <m-list-cell title={c('用令牌做设计', 'Designing With Tokens')} subtitle="Lin Chen" chevron interactive></m-list-cell>
                  <m-list-cell title={c('安静界面', 'The Quiet Interface')} subtitle="Noah Williams" chevron interactive></m-list-cell>
                  <m-list-cell title={c('系统而非屏幕', 'Systems, Not Screens')} subtitle="Maya Ortiz" chevron interactive></m-list-cell>
                </div>
                <m-tab-bar
                  value="library"
                  items={[
                    { id: 'home', label: c('首页', 'Home'), icon: 'home' },
                    { id: 'search', label: c('搜索', 'Search'), icon: 'search' },
                    { id: 'library', label: c('资料库', 'Library'), icon: 'library' },
                    { id: 'profile', label: c('我的', 'Profile'), icon: 'user' },
                  ]}
                ></m-tab-bar>
              </div>
            </div>
            <div className="wall-meta">
              <h3>{t('移动端内容流', 'Mobile content')}</h3>
              <p>{t('44pt 导航 · 56pt 列表 · 49pt 标签栏', '44pt nav · 56pt cells · 49pt tab bar')}</p>
            </div>
          </article>

          <article className="wall-card wall-controls">
            <div className="wall-preview">
              <div className="wall-controls-inner">
                <div className="demo-row">
                  <d-button variant="primary" size="sm">{c('保存', 'Save')}</d-button>
                  <d-button variant="secondary" size="sm">{c('取消', 'Cancel')}</d-button>
                </div>
                <d-input label={c('邮箱', 'Email')} value="lin@acme.com" clearable></d-input>
                <div className="demo-row">
                  <d-switch checked label={c('通知', 'Alerts')}></d-switch>
                  <d-badge tone="success" dot>{c('运行中', 'Live')}</d-badge>
                </div>
                <d-segmented
                  value="week"
                  options={[
                    { value: 'day', label: c('日', 'Day') },
                    { value: 'week', label: c('周', 'Week') },
                    { value: 'month', label: c('月', 'Month') },
                  ]}
                ></d-segmented>
              </div>
            </div>
            <div className="wall-meta">
              <h3>{t('控件', 'Controls')}</h3>
              <p>{t('32px 控件 · 10px 圆角 · 清晰焦点环', '32px controls · 10px radius · crisp focus ring')}</p>
            </div>
          </article>

          <article className="wall-card wall-search">
            <div className="wall-preview">
              <div className="wall-search-inner">
                <d-search-field placeholder={c('搜索组件、命令…', 'Search components, commands…')} shortcut="⌘K"></d-search-field>
                <div className="wall-result">
                  <span className="wall-result-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                      <path d="m9 18-6-6 6-6M15 6l6 6-6 6"></path>
                    </svg>
                  </span>
                  <span>
                    <strong>{c('命令面板', 'Command palette')}</strong>
                    <em>{c('⌘K · 随处导航', '⌘K · Navigate anywhere')}</em>
                  </span>
                  <kbd>↵</kbd>
                </div>
                <div className="wall-result">
                  <span className="wall-result-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="6.5"></circle>
                      <path d="m16 16 4 4"></path>
                    </svg>
                  </span>
                  <span>
                    <strong>{c('搜索框', 'Search field')}</strong>
                    <em>{c('带快捷键的工具栏入口', 'Toolbar entry with shortcut')}</em>
                  </span>
                </div>
              </div>
            </div>
            <div className="wall-meta">
              <h3>{t('命令与搜索', 'Command & search')}</h3>
              <p>{t('640px 面板 · 30px 模糊 · 全键盘操作', '640px panel · 30px blur · full keyboard')}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="home-closing">
        <h2>{t('从 token 开始，按平台取用。', 'Start with tokens. Use by platform.')}</h2>
        <p>
          {t(
            '阅读安装步骤，或直接打开任意组件页查看实时预览、代码、属性与可访问性说明。',
            'Read the setup, or open any component page for live previews, code, props and accessibility notes.',
          )}
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={hrefFor('/docs')}>
            {t('快速开始', 'Get started')}
            <ArrowRightIcon />
          </a>
          <a className="button button-tertiary" href={hrefFor('/design')}>
            {t('查看 tokens', 'Browse tokens')}
          </a>
        </div>
      </section>
    </div>
  );
}
