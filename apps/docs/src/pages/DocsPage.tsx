import { CodeBlock } from '../components/CodeBlock';
import { DocsShell, type TocItem } from '../components/DocsShell';
import { useApp } from '../lib/app-context';

const toc: TocItem[] = [
  { id: 'packages', zh: '选择包', en: 'Packages' },
  { id: 'install', zh: '安装', en: 'Install' },
  { id: 'usage', zh: '最小示例', en: 'Usage' },
  { id: 'docs', zh: '运行文档', en: 'Run the docs' },
  { id: 'principles', zh: '落地原则', en: 'Principles' },
  { id: 'ai', zh: 'AI 接入', en: 'AI setup' },
];

export function DocsPage() {
  const { t } = useApp();

  return (
    <DocsShell path="/docs" toc={toc}>
      <article className="prose">
        <header className="page-head">
          <span className="eyebrow">{t('快速开始', 'Getting started')}</span>
          <h1>{t('从 token 到两种平台', 'From tokens to two platforms')}</h1>
          <p className="lead">
            {t(
              'Acme UI 用一组 token 支撑两套独立的组件语言。桌面端与移动端各自拥有布局、密度、交互与动效规则，但共享颜色、字体与无障碍标准。',
              'Acme UI uses one token set to support two independent component languages. Desktop and mobile each own their layout, density, interaction and motion rules, while sharing color, type and accessibility standards.',
            )}
          </p>
        </header>

        <section id="packages" className="doc-section">
          <h2>{t('选择包', 'Packages')}</h2>
          <p>
            {t(
              '先装 token，再按目标平台安装一个或两个组件包。不要在移动端引入桌面包，也不要靠媒体查询把桌面组件缩成移动布局。',
              'Install tokens first, then one or both component packages. Do not ship the desktop package to mobile, and never shrink desktop components with media queries.',
            )}
          </p>
          <div className="package-grid">
            <div className="package-card">
              <span className="package-tag">tokens</span>
              <h3>@ui-kit/tokens</h3>
              <p>{t('CSS 变量、JSON 与浅色/深色语义层。所有间距、圆角与时长都从这里来。', 'CSS variables, JSON and light/dark semantic layers. Every space, radius and duration starts here.')}</p>
            </div>
            <div className="package-card">
              <span className="package-tag">desktop</span>
              <h3>@ui-kit/desktop</h3>
              <p>{t('d-* 元素：表格、侧栏、工具栏、命令面板等 70 个桌面组件。', 'd-* elements: 70 desktop components including table, sidebar, toolbar and command palette.')}</p>
            </div>
            <div className="package-card">
              <span className="package-tag">mobile</span>
              <h3>@ui-kit/mobile</h3>
              <p>{t('m-* 元素：导航栏、标签栏、列表、底部 Sheet 等 29 个移动组件。', 'm-* elements: 29 mobile components including nav bar, tab bar, list cells and bottom sheet.')}</p>
            </div>
            <div className="package-card">
              <span className="package-tag">adapters</span>
              <h3>@ui-kit/react · vue</h3>
              <p>{t('可选的框架封装，事件与属性遵循原生自定义元素语义。', 'Optional framework wrappers that keep native custom-element semantics for props and events.')}</p>
            </div>
          </div>
        </section>

        <section id="install" className="doc-section">
          <h2>{t('安装与注册', 'Install and register')}</h2>
          <p>
            {t(
              '以 pnpm 工作区为例。自定义元素在导入时注册，无需额外插件；v5.2 起导入组件包会自动注入 token 变量，base.css 为可选的基础排版层。',
              'Using a pnpm workspace as an example. Custom elements register on import with no extra plugin; since v5.2 the component packages inject token variables automatically, and base.css is an optional document-level layer.',
            )}
          </p>
          <CodeBlock
            label="Terminal"
            code={`pnpm add @ui-kit/desktop @ui-kit/mobile`}
          />
          <CodeBlock
            label="main.ts"
            code={`import '@ui-kit/tokens/base.css';
import '@ui-kit/desktop';
import '@ui-kit/mobile';

document.documentElement.dataset.theme = 'light';`}
          />
          <p className="note">
            {t(
              '需要自己控制 token 时改用 @ui-kit/desktop/without-tokens 并显式引入 @ui-kit/tokens/tokens.css。React 与 Vue 的完整接入代码见接入指南。',
              'To control tokens yourself, import @ui-kit/desktop/without-tokens and @ui-kit/tokens/tokens.css explicitly. Full React and Vue setup lives in the setup guide.',
            )}
          </p>
        </section>

        <section id="usage" className="doc-section">
          <h2>{t('最小示例', 'Minimal usage')}</h2>
          <p>
            {t(
              '同一业务动作在两种平台使用不同组件与尺寸。桌面端可以更密，移动端保持 44pt 以上的触控目标。',
              'The same action uses different components and sizes per platform. Desktop can be denser; mobile keeps touch targets at 44pt or more.',
            )}
          </p>
          <div className="split-code">
            <div>
              <span className="code-caption">{t('桌面', 'Desktop')}</span>
              <CodeBlock code={`<d-table selectable resizable
  .columns=\${columns}
  .rows=\${rows}
></d-table>

<d-button variant="primary">Save changes</d-button>`} />
            </div>
            <div>
              <span className="code-caption">{t('移动', 'Mobile')}</span>
              <CodeBlock code={`<m-nav-bar title="Library" large-title></m-nav-bar>
<m-list-cell title="Interface Motion" chevron></m-list-cell>
<m-tab-bar .items=\${items} value="library"></m-tab-bar>`} />
            </div>
          </div>
        </section>

        <section id="docs" className="doc-section">
          <h2>{t('运行这套文档', 'Run this documentation')}</h2>
          <p>
            {t(
              '文档站本身是 React + Vite + TypeScript 的静态站点，不依赖任何 UI 框架。开发模式与静态产物：',
              'The docs site is a static React + Vite + TypeScript app with no UI framework. Development mode and static output:',
            )}
          </p>
          <CodeBlock
            label="Terminal"
            code={`pnpm docs          # development at http://127.0.0.1:5173
pnpm build:docs    # static output in apps/docs/dist
pnpm verify:docs   # Playwright checks and screenshots`}
          />
          <p className="note">
            {t(
              'Storybook 仍保留为内部调试入口（pnpm --filter @ui-kit/docs storybook:dev），但不属于默认构建与交付。',
              'Storybook remains an internal debugging entry (pnpm --filter @ui-kit/docs storybook:dev), but is not part of the default build or delivery.',
            )}
          </p>
        </section>

        <section id="principles" className="doc-section">
          <h2>{t('落地原则', 'Implementation principles')}</h2>
          <ul className="check-list">
            <li>{t('间距、圆角与时长只引用 token 变量，不写魔法值。', 'Use token variables for every space, radius and duration — no magic values.')}</li>
            <li>{t('平台差异放在组件包内，而不是业务层写媒体查询分叉。', 'Keep platform differences inside the packages, not in media-query forks in product code.')}</li>
            <li>{t('所有交互元素保留键盘路径与清晰焦点环。', 'Every interactive element keeps a keyboard path and a visible focus ring.')}</li>
            <li>{t('动效只解释状态变化，并为 prefers-reduced-motion 提供回退。', 'Motion only explains a state change, with a fallback for prefers-reduced-motion.')}</li>
          </ul>
        </section>

        <section id="ai" className="doc-section">
          <h2>{t('AI 接入', 'AI setup')}</h2>
          <p>
            {t(
              '仓库根 AGENTS.md 是硬规则，components.manifest.json 是 83 个组件的机器可读清单，站点根目录的 llms.txt 与 llms-full.txt 供检索型助手抓取。完整说明见 docs/AI-USAGE.md。',
              'The repo-root AGENTS.md holds the hard rules, components.manifest.json lists all 83 components, and llms.txt / llms-full.txt at the site root serve retrieval-based assistants. Full instructions live in docs/AI-USAGE.md.',
            )}
          </p>
          <p>
            <a href="https://github.com/anhuitanfei/acme-ui/blob/main/AGENTS.md">AGENTS.md</a>
            {' · '}
            <a href="https://github.com/anhuitanfei/acme-ui/blob/main/components.manifest.json">components.manifest.json</a>
            {' · '}
            <a href="./llms.txt">llms.txt</a>
            {' · '}
            <a href="./llms-full.txt">llms-full.txt</a>
            {' · '}
            <a href="https://github.com/anhuitanfei/acme-ui/blob/main/docs/AI-USAGE.md">docs/AI-USAGE.md</a>
          </p>
          <CodeBlock
            label=".cursor/rules/ui-kit.mdc"
            code={`---
description: Acme UI Kit 组件与硬规则
globs: ["src/**/*.{ts,tsx,js,jsx,vue,html}"]
alwaysApply: true
---
使用前先读 AGENTS.md 与 components.manifest.json；d-* 桌面、m-* 移动，
数组/对象走 property，布尔属性不写 ="false"，移动事件用 m-*。`}
          />
          <CodeBlock
            label="CLAUDE.md / .github/copilot-instructions.md / .qoder/rules/ui-kit.md"
            code={`# Claude Code: @AGENTS.md
# Copilot: 指向 https://raw.githubusercontent.com/anhuitanfei/acme-ui/main/AGENTS.md
# Qoder: trigger: always_on + 引用 AGENTS.md 与 components.manifest.json`}
          />
        </section>
      </article>
    </DocsShell>
  );
}
