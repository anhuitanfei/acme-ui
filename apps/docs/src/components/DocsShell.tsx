import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useApp } from '../lib/app-context';
import { hrefFor } from '../lib/router';
import { navGroups } from '../data/navigation';

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={open ? 'nav-chevron open' : 'nav-chevron'}
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6"></path>
    </svg>
  );
}

export function DocsNav({ path, onNavigate }: { path: string; onNavigate?: () => void }) {
  const { locale } = useApp();
  const navRef = useRef<HTMLElement>(null);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const active = navRef.current?.querySelector<HTMLElement>('.docs-nav a.active');
    active?.scrollIntoView({ block: 'nearest' });
  }, [path]);

  return (
    <nav className="docs-nav" aria-label="Documentation" data-testid="docs-sidebar" ref={navRef}>
      {navGroups.map((group) => {
        const hasActive = group.items.some((item) => item.path === path);
        const isOpen = hasActive || !collapsed[group.id];
        return (
          <div className="nav-group" key={group.id} data-group={group.id}>
            <button
              type="button"
              className="nav-group-title"
              aria-expanded={isOpen}
              onClick={() => setCollapsed((current) => ({ ...current, [group.id]: isOpen }))}
            >
              <span className="nav-group-name">
                <span className="nav-group-zh">{locale === 'zh' ? group.zh : group.en}</span>
                {locale === 'zh' ? <span className="nav-group-en">{group.en}</span> : null}
              </span>
              <span className="nav-group-count">{group.items.length}</span>
              <Chevron open={isOpen} />
            </button>
            {isOpen
              ? group.items.map((item) => (
                  <a
                    key={item.path}
                    href={hrefFor(item.path)}
                    className={path === item.path ? 'active' : ''}
                    data-nav={item.path}
                    aria-label={locale === 'zh' ? `${item.zh} ${item.en}` : item.en}
                    onClick={onNavigate}
                  >
                    <span className="nav-item-zh">{locale === 'zh' ? item.zh : item.en}</span>
                    {locale === 'zh' ? <span className="nav-item-en">{item.en}</span> : null}
                  </a>
                ))
              : null}
          </div>
        );
      })}
    </nav>
  );
}

export interface TocItem {
  id: string;
  zh: string;
  en: string;
}

export function DocsShell({
  path,
  toc,
  wide = false,
  children,
}: {
  path: string;
  toc: TocItem[];
  wide?: boolean;
  children: ReactNode;
}) {
  const { locale, t } = useApp();
  const [activeId, setActiveId] = useState(toc[0]?.id ?? '');

  useEffect(() => {
    setActiveId(toc[0]?.id ?? '');
    let frame = 0;
    const measure = () => {
      frame = 0;
      let current = toc[0]?.id ?? '';
      for (const item of toc) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= 160) current = item.id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [path, toc]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="docs-shell">
      <aside className="docs-sidebar">
        <div className="docs-sidebar-inner">
          <DocsNav path={path} />
        </div>
      </aside>
      <main className={wide ? 'docs-main wide' : 'docs-main'}>{children}</main>
      <aside className="docs-toc" aria-label="On this page" data-testid="docs-toc">
        <span className="toc-title">{t('本页内容', 'On this page')}</span>
        {toc.map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => scrollTo(item.id)}
            data-toc={item.id}
            className={activeId === item.id ? 'active' : ''}
            aria-current={activeId === item.id ? 'location' : undefined}
          >
            {locale === 'zh' ? item.zh : item.en}
          </button>
        ))}
      </aside>
    </div>
  );
}
