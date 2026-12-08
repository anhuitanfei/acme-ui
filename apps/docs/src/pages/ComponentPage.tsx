import { useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import { DocsShell, type TocItem } from '../components/DocsShell';
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, ResetIcon } from '../components/icons';
import { PreviewStage } from '../components/PreviewStage';
import { desktopDemos, mobileDemos } from '../data/demos';
import { categoryMeta, categoryOf } from '../data/navigation';
import { componentNamesZh } from '../data/labels';
import { byId, registry } from '../data/registry';
import { useApp } from '../lib/app-context';
import { hrefFor } from '../lib/router';

const displayOnlyNotes: Record<string, { zh: string; en: string }> = {
  badge: { zh: '展示型：徽标只呈现状态，不接受点击。', en: 'Display only: badges show status and are not clickable.' },
  avatar: { zh: '展示型：头像用于标识身份，悬停仅显示姓名。', en: 'Display only: avatars identify people; hover only reveals the name.' },
  'avatar-group': { zh: '展示型：头像组展示成员，悬停显示姓名。', en: 'Display only: avatar groups show members; hover reveals names.' },
  progress: { zh: '展示型：进度条展示任务进度，不提供交互。', en: 'Display only: progress bars report task progress.' },
  skeleton: { zh: '展示型：骨架屏是加载占位，不接受交互。', en: 'Display only: skeletons are loading placeholders.' },
  statistic: { zh: '展示型：统计值只读。', en: 'Display only: statistics are read-only values.' },
  'description-list': { zh: '展示型：描述列表为只读信息。', en: 'Display only: description lists are read-only.' },
  timeline: { zh: '展示型：时间线按时间展示事件，不提供交互。', en: 'Display only: timelines present events over time.' },
  chart: { zh: '交互型：悬停或键盘查看数据，点击数据点与图例派发事件。', en: 'Interactive: hover or use the keyboard to inspect data; points and legend emit events.' },
  qrcode: { zh: '展示型：二维码由内容生成，无需交互。', en: 'Display only: QR codes are generated from content.' },
  watermark: { zh: '展示型：水印是视觉叠加层。', en: 'Display only: watermarks are a visual overlay.' },
  affix: { zh: '展示型：固钉随滚动吸顶，无需点击。', en: 'Display only: affix pins on scroll without a click.' },
  grid: { zh: '展示型：栅格用于布局。', en: 'Display only: grids are a layout primitive.' },
  divider: { zh: '展示型：分割线为纯装饰。', en: 'Display only: dividers are decorative.' },
  spin: { zh: '展示型：加载指示器不接受交互。', en: 'Display only: loading spinners are not interactive.' },
  'pull-refresh': { zh: '手势型：下拉触发刷新，需在移动端模拟手势。', en: 'Gesture: pull down to refresh; verify with a touch gesture.' },
};

const toc: TocItem[] = [
  { id: 'preview', zh: '实时预览', en: 'Preview' },
  { id: 'code', zh: '代码', en: 'Code' },
  { id: 'props', zh: '属性', en: 'Props' },
  { id: 'accessibility', zh: '可访问性', en: 'Accessibility' },
];

const specs: Record<string, { zh: string; en: string }> = {
  table: { zh: '固定列 · 列宽拖拽 · 多列排序 · 筛选 · 分页 · 选择 · 可展开列 · 树形 · 虚拟滚动', en: 'Fixed columns · resize · multi-sort · filters · pages · selection · expandable column · trees · virtual' },
  'command-palette': { zh: '640px 面板 · 30px 模糊 · 方向键与 Enter', en: '640px panel · 30px blur · arrows and Enter' },
  'context-menu': { zh: '216px 菜单 · 12px 圆角 · 红色危险项', en: '216px menu · 12px radius · red destructive item' },
  sidebar: { zh: '248px / 72px · 选中项 2px 强调条', en: '248px / 72px · 2px selected indicator' },
  toolbar: { zh: '52px 高 · 发丝线 · 模糊与饱和', en: '52px high · hairline · blur and saturation' },
  sheet: { zh: '桌面右侧 420px · 移动底部 20px 圆角 · 30% 下拉关闭', en: '420px right on desktop · 20px bottom sheet on mobile · 30% drag to close' },
  'nav-bar': { zh: '44pt 栏高 · 34px 大标题 · 滚动 24px 收起', en: '44pt bar · 34px large title · collapses after 24px' },
  'tab-bar': { zh: '49pt + 安全区 · 顶部发丝线', en: '49pt + safe area · top hairline' },
  'list-cell': { zh: '56 / 64pt · 分隔线内缩 16px · 按压 6%', en: '56 / 64pt · 16px divider inset · 6% press' },
  'swipe-action': { zh: '左滑 30% 吸附 · 72px 操作区 · 纵向滚动优先', en: '30% swipe threshold · 72px actions · vertical scroll wins' },
  'action-sheet': { zh: '底部操作列表 · 取消独立成组', en: 'Bottom action list · cancel grouped separately' },
  alert: { zh: '270px 警告框 · 最多两个操作', en: '270px alert · at most two actions' },
};

export function ComponentPage({ id }: { id: string }) {
  const { t, locale, theme: docsTheme } = useApp();
  const entry = byId(id);
  const initialPlatform = entry?.platform === 'mobile' ? 'mobile' : 'desktop';
  const [platform, setPlatform] = useState<'desktop' | 'mobile'>(initialPlatform);
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');
  const [previewLocale, setPreviewLocale] = useState<'zh' | 'en'>(locale);
  const [variant, setVariant] = useState('default');
  const [resetKey, setResetKey] = useState(0);

  if (!entry) {
    return (
      <div className="not-found">
        <h1>{t('未找到组件', 'Component not found')}</h1>
        <p>{t('这个地址没有对应的组件。', 'No component matches this address.')}</p>
        <a className="button button-primary" href={hrefFor('/components')}>
          {t('返回组件列表', 'Back to components')}
        </a>
      </div>
    );
  }

  const supportsDesktop = entry.platform !== 'mobile';
  const supportsMobile = entry.platform !== 'desktop';
  const demos = platform === 'desktop' ? desktopDemos : mobileDemos;
  const Demo = (variant !== 'default' ? demos[`${entry.id}:${variant}`] : undefined) ?? demos[entry.id];
  const variants = entry.variants?.length ? entry.variants : [{ id: 'default', zh: '默认', en: 'Default' }];
  const activeVariant = variants.some((item) => item.id === variant) ? variant : variants[0]?.id ?? 'default';
  const code = entry.code[platform];
  const note =
    specs[entry.id] ??
    (platform === 'desktop'
      ? { zh: '桌面语言：更密的信息、更小的控件与完整键盘路径。', en: 'Desktop language: denser information, smaller controls and full keyboard paths.' }
      : { zh: '移动语言：44pt 触控下限、16px 页边距、无悬停依赖。', en: 'Mobile language: 44pt touch floor, 16px margins, no hover dependency.' });

  const index = registry.findIndex((item) => item.id === entry.id);
  const prev = registry[index - 1];
  const next = registry[index + 1];
  const zhName = componentNamesZh[entry.id] ?? entry.name;
  const displayName = locale === 'zh' ? zhName : entry.name;
  const platformText =
    entry.platform === 'both'
      ? t('桌面 + 移动', 'Desktop + Mobile')
      : entry.platform === 'desktop'
        ? t('桌面', 'Desktop')
        : t('移动', 'Mobile');
  const statusText = entry.status === 'new' ? t('新增', 'New') : t('测试版', 'Beta');

  const reset = () => {
    setPlatform(initialPlatform);
    setPreviewTheme('light');
    setPreviewLocale(locale);
    setVariant('default');
    setResetKey((value) => value + 1);
  };

  return (
    <DocsShell path={`/components/${entry.id}`} toc={toc}>
      <article className="prose component-page" data-testid="component-page" data-component-id={entry.id}>
        <header className="page-head component-head">
          <nav className="component-breadcrumb" aria-label={t('面包屑', 'Breadcrumb')}>
            <a href={hrefFor('/components')}>{t('组件', 'Components')}</a>
            <span aria-hidden="true">/</span>
            <a href={hrefFor('/components')}>
              {locale === 'zh' ? categoryMeta[categoryOf(entry.id)].zh : categoryMeta[categoryOf(entry.id)].en}
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{displayName}</span>
          </nav>
          <div className="component-title-row">
            <h1>
              <span className="title-zh">{displayName}</span>
              {locale === 'zh' ? <span className="title-en">{entry.name}</span> : null}
            </h1>
            {entry.status ? (
              <span className={`status-badge ${entry.status}`}>{statusText}</span>
            ) : null}
          </div>
          <p className="lead">{locale === 'zh' ? entry.zh : entry.en}</p>
          <div className="component-meta">
            <span className={`platform-pill ${entry.platform}`}>{platformText}</span>
            <code>{entry.tag}</code>
          </div>
        </header>

        <section id="preview" className="doc-section preview-section">
          <div className="preview-toolbar" data-testid="preview-toolbar">
            <div className="toolbar-group" role="group" aria-label={t('预览平台', 'Preview platform')}>
              <button
                type="button"
                className={platform === 'desktop' ? 'toolbar-option active' : 'toolbar-option'}
                aria-pressed={platform === 'desktop'}
                disabled={!supportsDesktop}
                onClick={() => setPlatform('desktop')}
                data-testid="preview-desktop-toggle"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <rect x="3" y="4.5" width="18" height="12" rx="2"></rect>
                  <path d="M9 20h6M12 16.5V20"></path>
                </svg>
                <span>{t('桌面', 'Desktop')}</span>
                <em>1440</em>
              </button>
              <button
                type="button"
                className={platform === 'mobile' ? 'toolbar-option active' : 'toolbar-option'}
                aria-pressed={platform === 'mobile'}
                disabled={!supportsMobile}
                onClick={() => setPlatform('mobile')}
                data-testid="preview-mobile-toggle"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <rect x="7" y="2.5" width="10" height="19" rx="2.5"></rect>
                  <path d="M11 18.5h2"></path>
                </svg>
                <span>{t('移动', 'Mobile')}</span>
                <em>390</em>
              </button>
            </div>

            <div className="toolbar-right">
              <div className="toolbar-group" role="group" aria-label={t('预览主题', 'Preview theme')}>
                <button
                  type="button"
                  className={previewTheme === 'light' ? 'toolbar-option compact active' : 'toolbar-option compact'}
                  aria-pressed={previewTheme === 'light'}
                  onClick={() => setPreviewTheme('light')}
                  data-testid="preview-theme-light"
                >
                  {t('浅色', 'Light')}
                </button>
                <button
                  type="button"
                  className={previewTheme === 'dark' ? 'toolbar-option compact active' : 'toolbar-option compact'}
                  aria-pressed={previewTheme === 'dark'}
                  onClick={() => setPreviewTheme('dark')}
                  data-testid="preview-theme-dark"
                >
                  {t('深色', 'Dark')}
                </button>
              </div>
              <div className="toolbar-group" role="group" aria-label={t('预览语言', 'Preview language')}>
                <button
                  type="button"
                  className={previewLocale === 'zh' ? 'toolbar-option compact active' : 'toolbar-option compact'}
                  aria-pressed={previewLocale === 'zh'}
                  onClick={() => setPreviewLocale('zh')}
                  data-testid="preview-locale-zh"
                >
                  中
                </button>
                <button
                  type="button"
                  className={previewLocale === 'en' ? 'toolbar-option compact active' : 'toolbar-option compact'}
                  aria-pressed={previewLocale === 'en'}
                  onClick={() => setPreviewLocale('en')}
                  data-testid="preview-locale-en"
                >
                  EN
                </button>
              </div>
              <button type="button" className="toolbar-reset" onClick={reset} data-testid="preview-reset">
                <ResetIcon />
                <span>{t('重置', 'Reset')}</span>
              </button>
              <button
                type="button"
                className="icon-button toolbar-open"
                onClick={() => window.open(`${window.location.pathname}#/components/${entry.id}`, '_blank', 'noopener')}
                aria-label={t('在新窗口打开', 'Open in new window')}
                data-testid="preview-open-window"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 4h6v6M20 4l-8 8"></path>
                  <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"></path>
                </svg>
              </button>
            </div>
          </div>

          {Demo ? (
            <PreviewStage platform={platform} theme={previewTheme} locale={previewLocale} component={entry.id}>
              <Demo key={`${resetKey}-${platform}-${previewLocale}-${activeVariant}`} locale={previewLocale} />
            </PreviewStage>
          ) : (
            <div className="demo-missing">
              {t('这个平台还没有预览。', 'No preview for this platform yet.')}
            </div>
          )}
          {displayOnlyNotes[entry.id] ? (
            <p className="demo-note display-note" data-testid="display-only-note">
              {locale === 'zh' ? displayOnlyNotes[entry.id].zh : displayOnlyNotes[entry.id].en}
            </p>
          ) : null}

          {variants.length > 1 ? (
            <div className="variant-tabs" role="tablist" aria-label={t('变体', 'Variants')} data-testid="variant-tabs">
              {variants.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeVariant === item.id}
                  className={activeVariant === item.id ? 'active' : ''}
                  onClick={() => setVariant(item.id)}
                  data-variant={item.id}
                >
                  {locale === 'zh' ? item.zh : item.en}
                </button>
              ))}
            </div>
          ) : null}

          <div className="preview-foot">
            <span className={`platform-dot ${platform}`}></span>
            <span>{locale === 'zh' ? note.zh : note.en}</span>
            <span className="preview-foot-right">
              {platform === 'desktop' ? t('桌面预览按 1440 布局', 'Desktop preview targets 1440') : t('移动预览按 390 画布', 'Mobile preview targets 390')}
            </span>
          </div>
        </section>

        <section id="code" className="doc-section narrow-block">
          <h2>{t('代码', 'Code')}</h2>
          <p>{t('复制即可运行；复杂属性通过属性绑定传入。', 'Copy and run; complex properties are passed through property bindings.')}</p>
          {code ? (
            <CodeBlock code={code} label={platform === 'desktop' ? 'HTML · d-*' : 'HTML · m-*'} />
          ) : (
            <p className="note">{t('该平台暂无示例。', 'No sample for this platform yet.')}</p>
          )}
        </section>

        <section id="props" className="doc-section narrow-block">
          <h2>{t('属性', 'Props')}</h2>
          <div className="props-wrap">
            <table className="props-table">
              <thead>
                <tr>
                  <th>{t('属性', 'Name')}</th>
                  <th>{t('说明', 'Description')}</th>
                  <th>{t('类型', 'Type')}</th>
                  <th>{t('默认值', 'Default')}</th>
                </tr>
              </thead>
              <tbody>
                {entry.props.map((prop) => (
                  <tr key={`${prop.name}-${prop.type}`}>
                    <td data-label={t('属性', 'Name')}><code>{prop.name}</code></td>
                    <td data-label={t('说明', 'Description')}>{locale === 'zh' ? prop.zh : prop.en}</td>
                    <td data-label={t('类型', 'Type')}><code className="type-code">{prop.type}</code></td>
                    <td data-label={t('默认值', 'Default')}><code>{prop.def}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="accessibility" className="doc-section narrow-block">
          <h2>{t('可访问性', 'Accessibility')}</h2>
          <ul className="a11y-list">
            {(locale === 'zh' ? entry.a11y.zh : entry.a11y.en).map((item) => (
              <li key={item}>
                <span className="a11y-check"><CheckIcon /></span>
                {item}
              </li>
            ))}
          </ul>
          <p className="note">
            {t(
              '所有交互元素都能通过键盘到达，并在深色模式下保持 4.5:1 以上的正文对比度。',
              'Every interactive element is keyboard reachable and keeps body text above a 4.5:1 contrast ratio in dark mode.',
            )}
          </p>
        </section>

        <nav className="pager" aria-label={t('组件翻页', 'Component pagination')}>
          {prev ? (
            <a className="pager-link prev" href={hrefFor(`/components/${prev.id}`)}>
              <span><ChevronLeftIcon /> {t('上一个', 'Previous')}</span>
              <strong>
                {locale === 'zh' ? componentNamesZh[prev.id] ?? prev.name : prev.name}
                {locale === 'zh' ? <em>{prev.name}</em> : null}
              </strong>
            </a>
          ) : (
            <span></span>
          )}
          {next ? (
            <a className="pager-link next" href={hrefFor(`/components/${next.id}`)}>
              <span>{t('下一个', 'Next')} <ChevronRightIcon /></span>
              <strong>
                {locale === 'zh' ? componentNamesZh[next.id] ?? next.name : next.name}
                {locale === 'zh' ? <em>{next.name}</em> : null}
              </strong>
            </a>
          ) : (
            <span></span>
          )}
        </nav>

        <p className="theme-note">
          {t('文档主题：', 'Docs theme: ')}
          {docsTheme === 'light' ? t('浅色', 'Light') : t('深色', 'Dark')}
        </p>
      </article>
    </DocsShell>
  );
}
