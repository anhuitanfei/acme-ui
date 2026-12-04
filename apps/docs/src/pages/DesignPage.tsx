import { DocsShell, type TocItem } from '../components/DocsShell';
import { useApp } from '../lib/app-context';

const toc: TocItem[] = [
  { id: 'language', zh: '双平台语言', en: 'Two languages' },
  { id: 'type', zh: '字体', en: 'Typography' },
  { id: 'color', zh: '颜色', en: 'Color' },
  { id: 'shape', zh: '间距与圆角', en: 'Space & shape' },
  { id: 'motion', zh: '动效', en: 'Motion' },
];

const swatches = [
  { name: 'surface', token: '--ui-color-surface' },
  { name: 'grouped-bg', token: '--ui-color-grouped-bg' },
  { name: 'label', token: '--ui-color-label' },
  { name: 'label-2', token: '--ui-color-label-2' },
  { name: 'separator', token: '--ui-color-separator' },
  { name: 'primary', token: '--ui-color-primary' },
  { name: 'accent-violet', token: '--ui-color-accent-violet' },
  { name: 'accent-orange', token: '--ui-color-accent-orange' },
  { name: 'accent-mint', token: '--ui-color-accent-mint' },
  { name: 'accent-sky', token: '--ui-color-accent-sky' },
  { name: 'accent-lemon', token: '--ui-color-accent-lemon' },
  { name: 'accent-pink', token: '--ui-color-accent-pink' },
];

const typeSpecimens = [
  { token: 'large-title', size: '34 / 41 · +0.012em', sample: '资料库', className: 'spec-large-title' },
  { token: 'title-1', size: '28 / 34 · +0.014em', sample: '为两种平台而设计', className: 'spec-title-1' },
  { token: 'title-3', size: '20 / 25 · −0.023em', sample: 'One quality bar', className: 'spec-title-3' },
  { token: 'body', size: '17 / 22 · −0.026em', sample: '移动端正文使用 17px/22px，控件标签也保持同一行高。', className: 'spec-body' },
  { token: 'footnote', size: '13 / 18 · −0.006em', sample: '分组标题与错误提示使用次要标签色。', className: 'spec-footnote' },
  { token: 'caption-2', size: '11 / 13 · +0.006em', sample: 'TAB LABEL · 11PX', className: 'spec-caption-2' },
];

const spaces = ['--ui-space-2', '--ui-space-4', '--ui-space-6', '--ui-space-8', '--ui-space-12', '--ui-space-16', '--ui-space-24'];
const radii = ['--ui-radius-control', '--ui-radius-control-lg', '--ui-radius-overlay', '--ui-radius-card', '--ui-radius-full'];

export function DesignPage() {
  const { t } = useApp();

  return (
    <DocsShell path="/design" toc={toc}>
      <article className="prose">
        <header className="page-head">
          <span className="eyebrow">{t('设计原则', 'Design principles')}</span>
          <h1>{t('一种气质，两种语言', 'One character, two languages')}</h1>
          <p className="lead">
            {t(
              '苹果式的克制不是“更小的字、更重的阴影”，而是清晰层级、留白、发丝线与准确的反馈。桌面与移动端共享这一点，但组织信息的方式不同。',
              'Apple-like restraint is not smaller type or heavier shadows. It is clear hierarchy, whitespace, hairlines and precise feedback. Desktop and mobile share that character but organize information differently.',
            )}
          </p>
        </header>

        <section id="language" className="doc-section">
          <h2>{t('双平台语言', 'Two platform languages')}</h2>
          <div className="language-grid">
            <div className="language-card">
              <span className="language-tag">Desktop · 37</span>
              <h3>{t('工具语言', 'Tool language')}</h3>
              <ul>
                <li>{t('248px 侧栏 + 内容 + 320px 检查器', '248px sidebar + content + 320px inspector')}</li>
                <li>{t('52px 工具栏，28–32px 控件', '52px toolbar, 28–32px controls')}</li>
                <li>{t('44px 表格行，悬停仅 4% 底色', '44px table rows, 4% hover wash')}</li>
                <li>{t('⌘K、右键菜单、可调列宽', '⌘K, context menus, resizable columns')}</li>
              </ul>
            </div>
            <div className="language-card">
              <span className="language-tag">Mobile · 23</span>
              <h3>{t('内容语言', 'Content language')}</h3>
              <ul>
                <li>{t('44pt 触控下限，16px 页边距', '44pt touch floor, 16px page margin')}</li>
                <li>{t('44pt 导航 + 34px 大标题', '44pt nav + 34px large title')}</li>
                <li>{t('49pt 标签栏 + 安全区留白', '49pt tab bar + safe areas')}</li>
                <li>{t('底部 Sheet、左滑操作、无悬停', 'Bottom sheets, swipe actions, no hover')}</li>
              </ul>
            </div>
          </div>
          <p className="note">
            {t(
              '两边不共享断点：桌面包不假设触控，移动包不假设悬停。业务层按设备选择包，而不是让一套组件猜。',
              'The two do not share breakpoints: the desktop package never assumes touch, the mobile package never assumes hover. Product code selects a package by device instead of asking one component set to guess.',
            )}
          </p>
        </section>

        <section id="type" className="doc-section">
          <h2>{t('字体', 'Typography')}</h2>
          <p>
            {t(
              '使用系统字体栈，不加载网络字体。HIG 的 Large Title / Title 1–3 默认 Regular；17px 的正文字距最紧（−0.026em），34px 反而放宽（+0.012em）。最小字号 11px。',
              'System font stack only, no webfonts. HIG large titles and Title 1–3 default to Regular; 17px body has the tightest tracking (−0.026em) while 34px opens up (+0.012em). The floor is 11px.',
            )}
          </p>
          <div className="type-list">
            {typeSpecimens.map((specimen) => (
              <div className="type-row" key={specimen.token}>
                <div className="type-meta">
                  <span>{specimen.token}</span>
                  <em>{specimen.size}</em>
                </div>
                <p className={specimen.className}>{specimen.sample}</p>
              </div>
            ))}
          </div>
          <div className="mono-block">font-family: var(--ui-font-sans)</div>
        </section>

        <section id="color" className="doc-section">
          <h2>{t('颜色', 'Color')}</h2>
          <p>
            {t(
              '主色为靛蓝 #5B4BDC，辅以紫罗兰、天蓝、薄荷、橙、柠檬与粉六组色相。分组页底色 #FBFBFE、卡片 #FFFFFF、次级底 #F5F4FB；深色为 #0A0A12 / #14141F / #1C1C2A。正文 #17161F，次要文字 #5E5B70（白底 7.1:1），弱化文字 #85829A（白底 4.6:1）。',
              'Indigo #5B4BDC leads, supported by violet, sky, mint, orange, lemon and pink. Grouped pages use #FBFBFE with #FFFFFF cards and #F5F4FB nested surfaces; dark uses #0A0A12 / #14141F / #1C1C2A. Body text is #17161F, secondary #5E5B70 (7.1:1 on white) and tertiary #85829A (4.6:1).',
            )}
          </p>
          <p>
            {t(
              '图表按靛蓝、天蓝、薄荷、橙、粉、柠檬六色循环；成功/警告/危险/信息与品牌色相互独立，徽标、进度、日历事件与 AI 组件都从同一组 accent token 取值。',
              'Charts cycle indigo, sky, mint, orange, pink and lemon; success, warning, danger and info stay independent of the brand. Badges, progress, calendar events and AI surfaces all read from the same accent tokens.',
            )}
          </p>
          <div className="swatch-grid">
            {swatches.map((swatch) => (
              <div className="swatch" key={swatch.name}>
                <span className="swatch-chip" style={{ background: `var(${swatch.token})` }}></span>
                <span className="swatch-name">{swatch.name}</span>
                <code>{swatch.token}</code>
              </div>
            ))}
          </div>
          <p className="note">
            {t(
              '切换顶栏的浅色/深色即可看到同一组 token 的语义映射；产品代码只引用语义变量。',
              'Toggle light/dark in the top bar to see the same tokens remap semantically; product code references semantic variables only.',
            )}
          </p>
        </section>

        <section id="shape" className="doc-section">
          <h2>{t('间距与圆角', 'Space & shape')}</h2>
          <p>
            {t(
              '移动端分组卡片圆角 10，Sheet 10–12，行高 44；桌面展示卡片仍为 20。控件圆角 10–12，胶囊为全圆角。',
              'Mobile grouped cards use a 10 radius, sheets 10–12, rows 44; desktop display cards stay at 20. Controls use 10–12, pills full.',
            )}
          </p>
          <div className="space-scale">
            {spaces.map((space) => (
              <div className="space-item" key={space}>
                <span className="space-bar" style={{ width: `var(${space})` }}></span>
                <code>{space.replace('--ui-space-', '')}</code>
              </div>
            ))}
          </div>
          <div className="radius-row">
            {radii.map((radius) => (
              <div className="radius-item" key={radius}>
                <span className="radius-box" style={{ borderRadius: `var(${radius})` }}></span>
                <code>{radius.replace('--ui-radius-', '')}</code>
                <em>{radius === '--ui-radius-full' ? 'full' : getComputedStyleValue(radius)}</em>
              </div>
            ))}
          </div>
        </section>

        <section id="motion" className="doc-section">
          <h2>{t('动效', 'Motion')}</h2>
          <p>
            {t(
              '状态变化 200–320ms，按压 100ms。Sheet 在 Reduce Motion 下改为淡入而不是位移；开关的拉伸反馈同时关闭。',
              'State changes run 200–320ms with 100ms presses. Under Reduce Motion, sheets crossfade instead of sliding and the switch stretch is removed.',
            )}
          </p>
          <div className="motion-table">
            {[
              ['press', '100ms', t('按压反馈', 'Press')],
              ['fast', '160ms', t('悬停、淡入', 'Hover, fade')],
              ['base', '240ms', t('状态切换、滑块', 'State change, slider')],
              ['slow', '320ms', t('面板、Sheet', 'Panels, sheet')],
            ].map(([token, duration, label]) => (
              <div className="motion-row" key={token}>
                <code>{token}</code>
                <strong>{duration}</strong>
                <span>{label}</span>
                <span className="motion-line" style={{ animationDuration: duration }}></span>
              </div>
            ))}
          </div>
          <div className="motion-demo" tabIndex={0}>
            <span className="motion-demo-dot"></span>
            <em>{t('悬停或聚焦查看 240ms 位移', 'Hover or focus to see a 240ms shift')}</em>
          </div>
        </section>
      </article>
    </DocsShell>
  );
}

function getComputedStyleValue(token: string): string {
  if (typeof window === 'undefined') return '';
  const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  return value || '';
}
