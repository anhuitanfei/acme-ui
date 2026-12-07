import { useApp } from '../lib/app-context';
import { hrefFor } from '../lib/router';
import { GithubIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon } from './icons';

const links = [
  { path: '/guide', zh: '接入', en: 'Setup', test: 'nav-guide' },
  { path: '/docs', zh: '文档', en: 'Docs', test: 'nav-docs' },
  { path: '/components', zh: '组件', en: 'Components', test: 'nav-components' },
  { path: '/design', zh: '设计', en: 'Design', test: 'nav-design' },
];

function isActive(path: string, target: string): boolean {
  if (target === '/components') return path === '/components' || path.startsWith('/components/');
  return path === target;
}

export function TopNav({
  path,
  onSearch,
  onMenu,
}: {
  path: string;
  onSearch: () => void;
  onMenu: () => void;
}) {
  const { locale, theme, setLocale, toggleTheme, t } = useApp();

  return (
    <header className="topnav">
      <div className="topnav-inner">
        <a className="brand" href={hrefFor('/')} aria-label={t('Acme UI 首页', 'Acme UI home')}>
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2.8 3.4 7.8v8.4L12 21.2l8.6-5V7.8z"></path>
              <path d="M12 12v9.2M3.4 7.8 12 12l8.6-4.2"></path>
            </svg>
          </span>
          <span className="brand-name">Acme UI</span>
          <span className="brand-version">v5.2</span>
        </a>

        <nav className="topnav-links" aria-label={t('主导航', 'Primary')}>
          {links.map((link) => (
            <a
              key={link.path}
              href={hrefFor(link.path)}
              className={isActive(path, link.path) ? 'active' : ''}
              data-testid={link.test}
            >
              {locale === 'zh' ? link.zh : link.en}
            </a>
          ))}
        </nav>

        <div className="topnav-tools">
          <button type="button" className="search-trigger" onClick={onSearch} data-testid="global-search">
            <SearchIcon width={15} height={15} />
            <span className="search-label">{t('搜索文档', 'Search docs')}</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? t('切换到深色', 'Switch to dark') : t('切换到浅色', 'Switch to light')}
            data-testid="theme-toggle"
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
          <button
            type="button"
            className="lang-button"
            onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
            aria-label={locale === 'zh' ? 'Switch to English' : '切换到中文'}
            data-testid="locale-toggle"
          >
            {locale === 'zh' ? '中' : 'EN'}
          </button>
          <a
            className="icon-button github-link"
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            data-testid="github-link"
          >
            <GithubIcon />
          </a>
          <button
            type="button"
            className="icon-button menu-button"
            onClick={onMenu}
            aria-label={t('打开导航', 'Open navigation')}
            data-testid="menu-toggle"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
