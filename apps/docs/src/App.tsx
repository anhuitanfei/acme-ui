import { useEffect, useMemo, useRef, useState } from 'react';
import { CloseIcon, MenuIcon } from './components/icons';
import { DocsNav } from './components/DocsShell';
import { TopNav } from './components/TopNav';
import { registry } from './data/registry';
import { componentNamesZh } from './data/labels';
import { useApp } from './lib/app-context';
import { useElementEvent } from './lib/use-element-event';
import { navigate, useHashRoute } from './lib/router';
import { ComponentsPage } from './pages/ComponentsPage';
import { ComponentPage } from './pages/ComponentPage';
import { DesignPage } from './pages/DesignPage';
import { DocsPage } from './pages/DocsPage';
import { GuidePage } from './pages/GuidePage';
import { HomePage } from './pages/Home';
import { ScenePage, type SceneId } from './pages/ScenePage';
import { hrefFor } from './lib/router';

export function App() {
  const { t, locale } = useApp();
  const route = useHashRoute();
  const path = route.split('?')[0];
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const palette = useRef<HTMLElement>(null);

  useEffect(() => {
    setDrawerOpen(false);
  }, [route]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useElementEvent(palette, 'd-close', () => setSearchOpen(false));
  useElementEvent(palette, 'd-command', (event) => {
    const id = String((event as CustomEvent).detail?.id ?? '');
    setSearchOpen(false);
    if (id.startsWith('component:')) navigate(`/components/${id.slice('component:'.length)}`);
    else if (id.startsWith('page:')) navigate(id.slice('page:'.length));
  });

  const paletteItems = useMemo(
    () => [
      ...registry.map((entry) => ({
        id: `component:${entry.id}`,
        label: locale === 'zh' ? `${componentNamesZh[entry.id] ?? entry.name} ${entry.name}` : entry.name,
        description: locale === 'zh' ? entry.zh : entry.en,
        group: t('组件', 'Components'),
        keywords: `${entry.keywords} ${entry.tag}`,
      })),
      ...registry.flatMap((entry) =>
        entry.props.map((prop) => ({
          id: `component:${entry.id}`,
          label: `${locale === 'zh' ? componentNamesZh[entry.id] ?? entry.name : entry.name} · ${prop.name}`,
          description: `${prop.type} — ${locale === 'zh' ? prop.zh : prop.en}`,
          group: t('属性', 'Props'),
          keywords: `${entry.name} ${entry.id} ${prop.name} ${prop.type} ${prop.zh} ${prop.en}`,
        })),
      ),
      {
        id: 'page:/guide',
        label: t('接入指南', 'Setup guide'),
        description: t('React、Vue 与原生项目的完整代码', 'Full code for React, Vue and vanilla apps'),
        group: t('页面', 'Pages'),
        keywords: 'guide setup react vue install tokens entry',
      },
      {
        id: 'page:/docs',
        label: t('快速开始', 'Getting started'),
        description: t('安装、注册与运行文档', 'Install, register and run the docs'),
        group: t('页面', 'Pages'),
        keywords: 'start install setup docs',
      },
      {
        id: 'page:/design',
        label: t('设计原则', 'Design principles'),
        description: t('双平台语言、字体、颜色与动效', 'Two languages, type, color and motion'),
        group: t('页面', 'Pages'),
        keywords: 'design tokens principles',
      },
      {
        id: 'page:/components',
        label: t('全部组件', 'All components'),
        description: t('按类别浏览 83 个组件', 'Browse all 83 components by category'),
        group: t('页面', 'Pages'),
        keywords: 'components index all',
      },
      {
        id: 'page:/scenes/forms',
        label: t('iOS 表单', 'iOS form'),
        description: t('分组卡片与真实字段行', 'Grouped cards and real field rows'),
        group: t('场景', 'Scenes'),
        keywords: 'scene form ios settings list',
      },
      {
        id: 'page:/scenes/settings',
        label: t('设置页', 'Settings'),
        description: t('分组列表、开关与标签栏', 'Grouped lists, switches and tabs'),
        group: t('场景', 'Scenes'),
        keywords: 'scene settings list ios',
      },
      {
        id: 'page:/scenes/list',
        label: t('列表', 'List'),
        description: t('主副标题、图标与 chevron', 'Titles, subtitles, icons and chevrons'),
        group: t('场景', 'Scenes'),
        keywords: 'scene list ios',
      },
    ],
    [locale, t],
  );

  const componentId = path.startsWith('/components/') ? path.slice('/components/'.length) : '';
  const sceneId = path.startsWith('/scenes/') ? (path.slice('/scenes/'.length) as SceneId) : '';

  let page = <NotFound />;
  if (path === '/') page = <HomePage />;
  else if (path === '/docs') page = <DocsPage />;
  else if (path === '/guide') page = <GuidePage />;
  else if (path === '/design') page = <DesignPage />;
  else if (path === '/components') page = <ComponentsPage />;
  else if (sceneId === 'forms' || sceneId === 'settings' || sceneId === 'list') page = <ScenePage key={sceneId} id={sceneId} />;
  else if (componentId) page = <ComponentPage key={componentId} id={componentId} />;

  return (
    <div className="app-shell">
      <TopNav
        path={path}
        onSearch={() => setSearchOpen(true)}
        onMenu={() => setDrawerOpen(true)}
      />

      {drawerOpen ? (
        <div className="drawer-scrim" onClick={() => setDrawerOpen(false)} data-testid="docs-drawer">
          <div className="drawer-panel" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-head">
              <span>{t('导航', 'Navigation')}</span>
              <button type="button" className="icon-button" onClick={() => setDrawerOpen(false)} aria-label={t('关闭导航', 'Close navigation')}>
                <CloseIcon />
              </button>
            </div>
            <DocsNav path={path} onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="page-content">{page}</div>

      <footer className="site-footer">
        <div className="footer-inner">
          <span className="footer-brand">
            <MenuIcon width={14} height={14} />
            Acme UI · v5.2
          </span>
          <span>{t('83 个组件 · 桌面 70 · 移动 29', '83 components · 70 desktop · 29 mobile')}</span>
          <span className="footer-links">
            <a href={hrefFor('/guide')}>{t('接入', 'Setup')}</a>
            <a href={hrefFor('/docs')}>{t('文档', 'Docs')}</a>
            <a href={hrefFor('/components')}>{t('组件', 'Components')}</a>
            <a href={hrefFor('/design')}>{t('设计', 'Design')}</a>
          </span>
        </div>
      </footer>

      <d-command-palette
        ref={palette}
        open={searchOpen}
        items={paletteItems}
        placeholder={t('搜索组件、页面与设置', 'Search components, pages, and settings')}
        data-testid="command-palette"
      ></d-command-palette>

      <d-toast-stack id="docs-toast"></d-toast-stack>
    </div>
  );
}

function NotFound() {
  const { t } = useApp();
  return (
    <div className="not-found">
      <span className="eyebrow">404</span>
      <h1>{t('这里没有页面', 'Nothing here')}</h1>
      <p>{t('地址可能已经改变，回到首页或组件列表继续。', 'That address may have moved. Return home or browse the components.')}</p>
      <div className="hero-actions">
        <a className="button button-primary" href={hrefFor('/')}>
          {t('回到首页', 'Back home')}
        </a>
        <a className="button button-secondary" href={hrefFor('/components')}>
          {t('浏览组件', 'Browse components')}
        </a>
      </div>
    </div>
  );
}
